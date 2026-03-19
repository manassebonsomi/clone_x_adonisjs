// app/controllers/timeline_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet' // Assurez-vous d'avoir ce modèle

export default class TimelineController {
  async index({ view, auth }: HttpContext) {
    const user = auth.user!
    // Récupération des tweets avec les relations
    // On trie par date de création décroissante (plus récent en haut)
    const tweets = await Tweet.query()
      .preload('user') // Chargement de l'auteur
      .withCount('commentaires')
      .withCount('likes')
      .orderBy('datePublication', 'desc')
      .limit(50)

    return view.render('pages/timeline', { tweets, user })
  }
}
