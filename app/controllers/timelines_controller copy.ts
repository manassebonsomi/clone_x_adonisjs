import db from '@adonisjs/lucid/services/db'
import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet'

export default class TimelineController {
  async index({ view, auth }: HttpContext) {
    const user = auth.user!

    // Requête SQL pour fusionner Tweets et Retweets
    // On sélectionne l'ID du tweet, l'ID de l'acteur, et la date de l'action
    const activities = await db.rawQuery(`
      SELECT id as tweet_id, id_user as actor_id, date_publication as activity_at, 'original' as type 
      FROM tweets
      UNION ALL
      SELECT id_tweet as tweet_id, id_user as actor_id, date_retweet as activity_at, 'retweet' as type 
      FROM retweets
      ORDER BY activity_at DESC
      LIMIT 50
    `)

    // Extraire les IDs pour charger les modèles proprement
    const tweetIds = activities[0].map((a: any) => a.tweet_id)
    
    // Charger les tweets avec leurs relations (auteur, likes, etc.)
    const tweetsData = await Tweet.query()
      .whereIn('id', tweetIds)
      .preload('user')
      .preload('retweets', (q) => q.where('id_user', user.id))
      .withCount('retweets')
      .withCount('likes') 

    // Re-structurer les données pour la vue
    // On veut garder l'ordre de la requête UNION et savoir qui a retweeté
    const feed = activities[0].map((activity: any) => {
      const tweet = tweetsData.find((t) => t.id === activity.tweet_id)
      return {
        ...activity,
        tweet: tweet,
        // On récupère les infos de l'acteur si c'est un retweet
        // (Optionnel : vous pourriez preload l'utilisateur acteur ici aussi)
      }
    })

    return view.render('pages/home', { feed })
  }
}