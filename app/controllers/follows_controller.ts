import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class FollowsController {
  async store({ params, auth, response }: HttpContext) {
    const userToFollow = await User.findOrFail(params.id)
    const currentUser = auth.user!

    // Empêcher de se suivre soi-même
    if (currentUser.id === userToFollow.id) {
      return response.badRequest({ message: "Vous ne pouvez pas vous suivre vous-même." })
    }

    // Vérifier si la relation existe déjà
    const isFollowing = await currentUser
      .related('abonnements')
      .query()
      .where('id_following', userToFollow.id)
      .first()

    if (isFollowing) {
      // Si déjà suivi -> Unfollow
      await currentUser.related('abonnements').detach([userToFollow.id])
    } else {
      // Si pas suivi -> Follow
      await currentUser.related('abonnements').attach([userToFollow.id])
    }

    return response.redirect().back()
  }
}
