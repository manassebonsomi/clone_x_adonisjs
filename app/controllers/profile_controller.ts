import type { HttpContext } from '@adonisjs/core/http'
import type { MultipartFile } from '@adonisjs/core/bodyparser'
import User from '#models/user'
import vine from '@vinejs/vine'
import UploadService from '#services/upload_service'
import { inject } from '@adonisjs/core'
import Tweet from '#models/tweet'
import db from '@adonisjs/lucid/services/db'

@inject() // Injecter le service dans le constructeur
export default class ProfileController {
  async show({ params, view, auth, response }: HttpContext) {
    // Récupérer l'utilisateur (soit par ID, soit le profil connecté)
    const userId = params.id || auth.user!.id

    if (Number.isNaN(userId)) {
      return response.badRequest('Utilisateur invalide')
    }

    const userProfile = await User.query()
      .where('id', userId)
      .withCount('tweets')
      .withCount('abonnements') // Les gens qu'il suit (Following)
      .withCount('abonnes')     // Les gens qui le suivent (Followers)
      .firstOrFail()
    // Récupération de l'activité (Tweets originaux + Retweets de cet utilisateur)
    /*
    const result = await db.rawQuery(`
      SELECT
        id as activity_id,
        id as tweet_id,
        id_user as actor_id,
        date_publication as activity_at,
        'original' as type,
        NULL as quote_content
      FROM tweets
      WHERE id_user = :id

      UNION ALL

      SELECT
        id as activity_id,
        id_tweet as tweet_id,
        id_user as actor_id,
        date_retweet as activity_at,
        'retweet' as type,
        contenu as quote_content
      FROM retweets
      WHERE id_user = :id

      ORDER BY activity_at DESC
    `, { id: userId })
    */
    const currentUserId = auth.user!.id
    const targetUserId = userId // L'ID du profil visité

    const result = await db.rawQuery(`
      SELECT
        activity_id, tweet_id, actor_id, activity_at, type, quote_content
      FROM (
        SELECT
          id as activity_id,
          id as tweet_id,
          id_user as actor_id,
          date_publication as activity_at,
          'original' as type,
          NULL as quote_content
        FROM tweets
        WHERE id_user = :targetId

        UNION ALL

        SELECT
          id as activity_id,
          id_tweet as tweet_id,
          id_user as actor_id,
          date_retweet as activity_at,
          'retweet' as type,
          contenu as quote_content
        FROM retweets
        WHERE id_user = :targetId
      ) as activities

      -- FILTRE DE SÉCURITÉ : Ne rien renvoyer si un blocage existe
      WHERE NOT EXISTS (
        SELECT 1 FROM blocks
        WHERE (id_blocker = :me AND id_blocked = :targetId)
           OR (id_blocker = :targetId AND id_blocked = :me)
      )

      ORDER BY activity_at DESC
    `, {
      targetId: targetUserId,
      me: currentUserId
    })

    // Hydratation des objets Tweet pour la vue
    // const rows = result.rows || []
    const rows = Array.isArray(result.rows) ? result.rows : []
    const feed = await Promise.all(rows.map(async (row: any) => {
      const tweet = await Tweet.query()
        .where('id', row.tweet_id)
        .preload('user')
        .withCount('commentaires')
        .withCount('retweets')
        .withCount('likes')
        .first()

      return {
        ...row,
        tweet,
        actor_name: userProfile.name // L'acteur ici est forcément le proprio du profil
      }
    }))

    // Vérifier si l'utilisateur connecté suit ce profil (pour le bouton Follow/Unfollow)
    let isFollowing = false
    if (auth.user && auth.user.id !== userProfile.id) {
      const followCheck = await auth.user
        .related('abonnements')
        .query()
        .where('id_following', userProfile.id)
        .first()
      isFollowing = !!followCheck
    }

      let isBlockedByMe = false

      if (auth.user && auth.user.id !== userProfile.id) {
        const blockCheck = await auth.user
          .related('blockedUsers')
          .query()
          .where('id_blocked', userProfile.id)
          .first()

        isBlockedByMe = !!blockCheck
      }


    return view.render('pages/profile', {
      userProfile,
      feed,
      isFollowing,
      isBlockedByMe,
      isOwner: auth.user?.id === userProfile.id
    })
  }

  async edit({ view, auth }: HttpContext) {
    return view.render('pages/profile_edit', { user: auth.user! })
  }

  // Constructeur pour le service
  constructor(protected uploadService: UploadService) {}

  async update({ request, auth, response, session }: HttpContext) {
    const user = auth.user!

    const updateProfileValidator = vine.compile(
      vine.object({
        name: vine.string().trim().minLength(3).maxLength(50),
        pseudo: vine.string().trim().minLength(3).maxLength(20),
        email: vine.string().email().trim(),
        bio: vine.string().trim().maxLength(160).optional(),
        adress: vine.string().trim().optional(),
        password: vine.string().minLength(8).confirmed().optional(),
        avatar: vine.file({
          size: '2mb',
          extnames: ['jpg', 'jpeg', 'png', 'webp'],
        }).optional(),
      })
    )

    let payload: { name: string; pseudo: string; email: string; bio?: string; adress?: string; password?: string; avatar?: MultipartFile }

    try {
        payload = await request.validateUsing(updateProfileValidator)
     } catch (error){
        session.flash('error', 'Informations erronées.')
        return response.redirect().back()
        }

        if (payload.avatar) {
          // Supprimer l'ancien avatar s'il existe
          if (user.avatarUrl) {
            await this.uploadService.deleteAvatar(user.avatarUrl)
          }
          // Uploader le nouveau et mettre à jour le modèle
          user.avatarUrl = await this.uploadService.uploadAvatar(payload.avatar)
        }

    // Mise à jour des infos de base
    user.name = payload.name
    user.pseudo = payload.pseudo
    user.email = payload.email
    user.bio = payload.bio || null
    user.adress = payload.adress || null

    // Gestion du mot de passe (uniquement s'il est rempli)
    if (payload.password) {
      user.password = payload.password
    }

    await user.save()

    session.flash('success', 'Profil mis à jour avec succès !')
    return response.redirect().toRoute('profile.show', { id: user.id })
  }
}
