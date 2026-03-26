import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet'
import Retweet from '#models/retweet'
import { validation } from '#validators/contenuValidation'

export default class RetweetsController {
  async index({ params, auth, response }: HttpContext) {

    const tweet = await Tweet.findOrFail(params.id)
    const user = auth.user!

    // Vérifier si l'utilisateur a déjà retweeté ce tweet
    const existingRetweet = await tweet
      .related('utilisateursRetweets')
      .query()
      .where('id_user', user.id)
      .first()

      if (!existingRetweet) {
        return response.redirect().toRoute('tweets.show', { id : tweet.id })
      }
      else {
        return response.redirect().back()
      }

      /*
    if (existingRetweet) {
      // Si oui, on annule le retweet
      await tweet.related('utilisateursRetweets').detach([user.id])
    } else {
      // Sinon, on ajoute le retweet
      await tweet.related('utilisateursRetweets').attach([user.id])
    }

   return response.redirect().back()
   */
  }

  async show({ params, view, auth }: HttpContext) {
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
    // Statistiques du tweet
    .withCount('commentaires')
    .withCount('retweets')
    .withCount('utilisateursRetweets')
    .withCount('likes')
    .firstOrFail()

    return view.render('pages/retweets/show', { tweet })
  }

  async toggle({ params, auth, request, session, response }: HttpContext) {
    const tweet = await Tweet.findOrFail(params.id)
    const user = auth.user!

    /*
    const validation = vine.compile(
      vine.object({
        contenu: vine.string().trim().minLength(1).maxLength(280)
      })
    )
    */

    let data: { contenu: string; }
  try {
     data = await request.validateUsing(validation)
    } catch (error){
    session.flash('error', 'Contenu Invalide.')
    return response.redirect().back()
    }

  // Création du Retweet
  await Retweet.create({
    contenu: data.contenu,
    idUser: user.id,
    idTweet: tweet.id,
  })

  // await tweet.related('utilisateursRetweets').attach([user.id])

  session.flash('success', 'Retweet posté avec succès.')
  return response.redirect().back()

    // return view.render('pages/retweets/show', { tweet })
  }

  public async destroy({ params, auth, response, session }: HttpContext) {
    const user = auth.user!

    // On cherche le retweet et on vérifie que l'utilisateur en est bien l'auteur
    const retweet = await Retweet.query()
      .where('id', params.id)
      .where('id_user', user.id)
      .first()

    if (!retweet) {
      session.flash('error', "Impossible de supprimer ce retweet ou vous n'en êtes pas l'auteur.")
      return response.redirect().back()
    }

    await retweet.delete()

    session.flash('success', 'Votre retweet a été supprimé avec succès.')
    return response.redirect('/home')
  }
}
