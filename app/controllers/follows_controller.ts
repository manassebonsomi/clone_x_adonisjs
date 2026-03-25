import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import db from '@adonisjs/lucid/services/db'

export default class FollowsController {
  async store({ params, auth, response }: HttpContext) {
    const userToFollow = await User.findOrFail(params.id)
    const currentUser = auth.user!

    // Empêcher de se suivre soi-même
    if (currentUser.id === userToFollow.id) {
      return response.badRequest({ message: "Vous ne pouvez pas vous suivre vous-même." })
    }

    // Vérifier si la relation existe déjà (Abonné)
    const isFollowing = await currentUser
      .related('abonnements')
      .query()
      .where('id_following', userToFollow.id)
      .first()

    if (isFollowing) {
      // Si déjà suivi -> Unfollow
      await currentUser.related('abonnements').detach([userToFollow.id])
      return response.redirect().back()
    }

    // Vérifier s'il y a déjà une demande en attente
    const pendingRequest = await db.from('follow_requests')
      .where('follower_id', currentUser.id)
      .where('following_id', userToFollow.id)
      .first()

    if (pendingRequest) {
      // Si demande existante -> On l'annule (Toggle)
      await db.from('follow_requests').where('id', pendingRequest.id).delete()
      return response.redirect().back()
    }

    // Logique de Follow ou Demande
    if (userToFollow.isPrivate) {
      // Compte privé : Créer une demande
      await db.table('follow_requests').insert({
        follower_id: currentUser.id,
        following_id: userToFollow.id,
        status: 'pending',
        created_at: new Date(),
        updated_at: new Date()
      })
    } else {
      // Compte public : Follow direct
      await currentUser.related('abonnements').attach([userToFollow.id])
    }

    return response.redirect().back()
  }

  // Voir les abonnés (Followers)
  async followers({ params, view }: HttpContext) {
    const user = await User.findOrFail(params.id)
    const followers = await user.related('abonnes').query()

    return view.render('pages/follows/list', {
      title: `Abonnés de ${user.name}`,
      users: followers
    })
  }

  // Voir les abonnements (Following)
  async following({ params, view }: HttpContext) {
    const user = await User.findOrFail(params.id)
    const following = await user.related('abonnements').query()

    return view.render('pages/follows/list', {
      title: `Abonnements de ${user.name}`,
      users: following
    })
  }

}
