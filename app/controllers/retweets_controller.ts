// app/controllers/retweets_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet'

export default class RetweetsController {
  async toggle({ params, auth, response }: HttpContext) {
    const tweet = await Tweet.findOrFail(params.id)
    const user = auth.user!

    // Vérifier si l'utilisateur a déjà retweeté ce tweet
    const existingRetweet = await tweet
      .related('utilisateursRetweets')
      .query()
      .where('id_user', user.id)
      .first()

    if (existingRetweet) {
      // Si oui, on annule le retweet (Detach)
      await tweet.related('utilisateursRetweets').detach([user.id])
    } else {
      // Sinon, on ajoute le retweet (Attach)
      await tweet.related('utilisateursRetweets').attach([user.id])

    }

    return response.redirect().back()
  }
}
