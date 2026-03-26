import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet'
import Commentaire from '#models/commentaire'
import { validation } from '#validators/contenuValidation'


export default class CommentsController {

  async comments({ params, view, auth }: HttpContext) {
    // const tweet = await Tweet.findOrFail(params.id)
    const user = auth.user!

    const tweet = await Tweet.query()
    .where('id', params.id)
    // Informations du tweet principal
    .preload('medias')
    .preload('user')
    .preload('utilisateursLikes', (query) => {
      query.where('users.id', user.id)
    })
    .preload('utilisateursRetweets', (query) => {
      query.where('id_user', user.id)
    })
    /*
    .preload('medias', (query) => {
      query.where('id_tweet', params.id)
    })
    */

      // CHARGEMENT DES COMMENTAIRES (RÉPONSES)
      .preload('commentaires', (query) => {
        query
          .preload('user') // Auteur de chaque commentaire
          /*
          .preload('utilisateursLikes', (q) => q.where('users.id', user.id))
          .preload('utilisateursRetweets', (q) => q.where('id_user', user.id))
          .withCount('likes')
          .withCount('retweets')
          .withCount('commentaires')
          */
          .orderBy('dateCommentaire', 'desc')
      })
    // Statistiques du tweet principal
    .withCount('commentaires')
    .withCount('retweets')
    .withCount('utilisateursRetweets')
    .withCount('likes')
    .firstOrFail()

    return view.render('pages/tweets/comments', { tweet })
  }

  async store({ params, response, request, auth, session }: HttpContext) {
    const tweet = await Tweet.findOrFail(params.id)

  // Validation du contenu du commentaire
  /*
  const validation = vine.compile(
    vine.object({
      contenu: vine.string().trim().minLength(1).maxLength(280)
    })
  ) */

  let data: { contenu: string; }
  try {
     data = await request.validateUsing(validation)
    } catch (error){
    session.flash('error', 'Contenu Invalide.')
    return response.redirect().back()
    }
  // Création du commentaire
  const user = auth.user!

  await Commentaire.create({
    contenu: data.contenu,
    idUser: user.id,
    idTweet: tweet.id,
  })

  // Redirection vers la page des commentaires du tweet
  session.flash('success', 'Commenter avec succès !')
  return response.redirect().toPath(`/tweets/${tweet.id}/comments`)
  }


  async edit({ params, view, response, auth }: HttpContext) {
    const commentaire = await Commentaire.findOrFail(params.id)

    // Vérification stricte de sécurité
    if (commentaire.idUser !== auth.user!.id) {
      return response.unauthorized('Vous ne pouvez pas modifier ce commentaire.')
    }

    return view.render('pages/tweets/comments/edit', { commentaire })
  }


  async update({ params, request, response, auth, session }: HttpContext) {
    const commentaire = await Commentaire.findOrFail(params.id)
    // Vérification stricte de sécurité
    if (commentaire.idUser !== auth.user!.id) {
      return response.unauthorized('Vous ne pouvez pas modifier ce commentaire.')
    }

    /*
    const validation = vine.compile(
      vine.object({
        contenu: vine.string().trim().minLength(1).maxLength(280),
      })
    ) */

    let payload: { contenu: string; }
    try {
       payload = await request.validateUsing(validation)
    } catch (error){
      session.flash('error.contenu', 'Contenu Invalide.')
        return response.redirect().back()
        }

        commentaire.contenu = payload.contenu
        await commentaire.save()

    session.flash('success', 'Commentaire modifié avec succès !')
    return response.redirect().toPath(`/tweets/${commentaire.idTweet}/comments`)
  }

  async destroy({ params, response, auth, session }: HttpContext) {
    const commentaire = await Commentaire.findOrFail(params.id)

    // Vérification stricte de sécurité
    if (commentaire.idUser !== auth.user!.id) {
      return response.unauthorized('Vous ne pouvez pas supprimer ce tweet.')
    }

    await commentaire.delete()

    session.flash('success', 'commentaire supprimé définitivement.')
    return response.redirect().back()
  }

}
