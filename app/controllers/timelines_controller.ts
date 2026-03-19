import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet'

export default class TimelineController {
  async index({ view, auth }: HttpContext) {
    const user = auth.user!
    // Récupération des tweets avec les relations
    // On trie par date de création décroissante (plus récent en haut)
    const tweets = await Tweet.query()
      .preload('user')
      .preload('utilisateursLikes', (query) => {
        query.where('users.id', user.id)
      })
      .preload('utilisateursRetweets', (query) => {
        query.where('id_user', auth.user!.id)
      })
      .withCount('commentaires')
      .withCount('retweets')
      .withCount('utilisateursRetweets')
      .withCount('likes')
      .orderBy('datePublication', 'desc')
      .limit(50)

    //console.log("=========================")
    //console.log(tweets)

    return view.render('pages/timeline', { tweets, user })
  }
}
