import db from '@adonisjs/lucid/services/db'
import Tweet from '#models/tweet'
import type { HttpContext } from '@adonisjs/core/http'

export default class TimelineController {
  async index({ view, auth }: HttpContext) {
    const user = auth.user!

    /* const result = await db.rawQuery(`
      SELECT id as tweet_id, id_user as actor_id, date_publication as activity_at, 'original' as type, NULL as quote_content
      FROM tweets
      UNION ALL
      SELECT id_tweet as tweet_id, id_user as actor_id, date_retweet as activity_at, 'retweet' as type, contenu as quote_content
      FROM retweets
      ORDER BY activity_at DESC
      LIMIT 50
    `) */

    const blockedIds = await db.from('blocks')
    .where('id_blocker', auth.user!.id)
    .orWhere('id_blocked', auth.user!.id)
    .select('id_blocker', 'id_blocked')

  // Extraire tous les IDs concernés pour les exclure
    const excludeIds = blockedIds.flatMap(b => [b.id_blocker, b.id_blocked])

    const result = await db.rawQuery(`
      SELECT
        t.id as tweet_id,
        t.id_user as actor_id,
        u.full_name as actor_name,
        t.date_publication as activity_at,
        'original' as type,
        NULL as quote_content
      FROM tweets t
      INNER JOIN users u ON u.id = t.id_user
      WHERE NOT (t.id_user = ANY(?))
      UNION ALL
      SELECT
        r.id_tweet as tweet_id,
        r.id_user as actor_id,
        u.full_name as actor_name,
        r.date_retweet as activity_at,
        'retweet' as type,
        r.contenu as quote_content
      FROM retweets r
      INNER JOIN users u ON u.id = r.id_user
      WHERE NOT (r.id_user = ANY(?))
      ORDER BY activity_at DESC
      LIMIT 50
    `, [excludeIds, excludeIds])

    const activities = result.rows || []
    const tweetIds = activities.map((a: any) => a.tweet_id)

    const tweetsData = tweetIds.length
      ? await Tweet.query()
          .whereIn('id', tweetIds)
          .preload('user')
          .preload('utilisateursLikes', (q) => q.where('users.id', user.id))
          .preload('utilisateursRetweets', (q) => q.where('id_user', user.id))
          .withCount('commentaires')
          .withCount('utilisateursRetweets', (q) => q.as('retweets_count'))
          .withCount('utilisateursLikes', (q) => q.as('likes_count'))
      : []

    const feed = activities.map((activity: any) => {
      return {
        ...activity,
        tweet: tweetsData.find((t) => t.id === activity.tweet_id),
      }
    })

    // console.log("=========================")
    // console.log(feed)

    return view.render('pages/timeline', { feed, user })
  }
}







/* import type { HttpContext } from '@adonisjs/core/http'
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

    console.log("=========================")
    console.log(tweets)

    return view.render('pages/timeline', { tweets, user })
  }
} */
