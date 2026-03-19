// app/controllers/timeline_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet'
import vine from '@vinejs/vine'

export default class TimelineController {
  async index({ view, auth }: HttpContext) {
    const user = auth.user!
    // Récupération des tweets avec les relations
    // On trie par date de création décroissante (plus récent en haut)
    const tweets = await Tweet.query()
      .preload('user') // Chargement de l'auteur
      .withCount('commentaires')
      .withCount('retweets')
      .withCount('likes')
      .orderBy('datePublication', 'desc')
      .limit(50)

      // console.log(tweets)

    return view.render('pages/timeline', { tweets, user })
  }

  async store({ request, response, auth, session }: HttpContext) {
    // Validation du contenu
    const tweetSchema = vine.compile(
      vine.object({
        contenu: vine.string().trim().minLength(2).maxLength(280),
      })
    )

    let payload: { contenu: string; }
    try {
       payload = await request.validateUsing(tweetSchema)
    } catch (error){
      session.flash('error.contenu', 'Contenu Invalide.')
      return response.redirect().back()
      }
    //  Création du tweet lié à l'utilisateur connecté
    await Tweet.create({
      contenu: payload.contenu,
      idUser: auth.user!.id,
    })

    // Retour à la timeline avec un message de succès
    session.flash('success', 'Votre tweet a été publié !')
    return response.redirect().back()
  }
}
