// app/controllers/tweets_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet'
import vine from '@vinejs/vine'

export default class TweetsController {
  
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

  async edit({ params, view, response, auth }: HttpContext) {
    const tweet = await Tweet.findOrFail(params.id)

    // Vérification stricte de sécurité
    if (tweet.idUser !== auth.user!.id) {
      return response.unauthorized('Vous ne pouvez pas modifier ce tweet.')
    }

    return view.render('pages/tweets/edit', { tweet })
  }

 
  async update({ params, request, response, auth, session }: HttpContext) {
    const tweet = await Tweet.findOrFail(params.id)

    // Vérification stricte de sécurité
    if (tweet.idUser !== auth.user!.id) {
      return response.unauthorized('Vous ne pouvez pas modifier ce tweet.')
    }

    const updateSchema = vine.compile(
      vine.object({
        contenu: vine.string().trim().minLength(1).maxLength(280),
      })
    )
    let payload: { contenu: string; }
    try {
       payload = await request.validateUsing(updateSchema)
    } catch (error){
      session.flash('error.contenu', 'Contenu Invalide.')
        return response.redirect().back()       
        }
        
    tweet.contenu = payload.contenu
    await tweet.save()

    session.flash('success', 'Tweet modifié avec succès !')
    return response.redirect('/home')
  }

  async destroy({ params, response, auth, session }: HttpContext) {
    const tweet = await Tweet.findOrFail(params.id)

    // Vérification stricte de sécurité
    if (tweet.idUser !== auth.user!.id) {
      return response.unauthorized('Vous ne pouvez pas supprimer ce tweet.')
    }

    await tweet.delete()

    session.flash('success', 'Tweet supprimé définitivement.')
    return response.redirect().back()
  }
}