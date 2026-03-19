// app/controllers/likes_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet'

export default class LikesController {
  async toggle({ params, auth, response }: HttpContext) {
    //  On récupère le tweet grâce à son ID
    const tweet = await Tweet.findOrFail(params.id)
    const userId = auth.user!.id // On utilise votre nom de colonne personnalisé

    // On vérifie si l'utilisateur actuel a déjà liké ce tweet
    // On fait une requête sur la table pivot "likes"
    const likeExistant = await tweet.related('utilisateursLikes')
      .query()
      .where('users.id', userId)
      .first()

    // Logique de Toggle (Basculement)
    if (likeExistant) {
      // S'il a déjà liké, on "détache" son ID (Suppression dans la table pivot)
      await tweet.related('utilisateursLikes').detach([userId])
    } else {
      // S'il n'a pas liké, on "attache" son ID (Création dans la table pivot)
      await tweet.related('utilisateursLikes').attach([userId])
    }

    // 4. On redirige l'utilisateur vers la page d'où il vient (la timeline)
    return response.redirect().back()
  }
}