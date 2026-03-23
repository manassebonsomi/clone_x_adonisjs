// app/controllers/blocks_controller.ts
import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class BlocksController {

  async index({ auth, view }: HttpContext) {
    const user = auth.user!

    // Charger la relation avec les utilisateurs bloqués
    await user.load('blockedUsers')

    return view.render('pages/settings/blocked_users', {
      blockedUsers: user.blockedUsers
    })
  }

  async store({ params, auth, response, session }: HttpContext) {
    const currentUser = auth.user!
    const targetUser = await User.findOrFail(params.id)

    if (currentUser.id === targetUser.id) {
      return response.badRequest("Vous ne pouvez pas vous bloquer vous-même.")
    }


    // Vérifier si déjà bloqué
    const alreadyBlocked = await currentUser
      .related('blockedUsers')
      .query()
      .where('id_blocked', targetUser.id)
      .first()

    if (alreadyBlocked) {
      // Débloquer
      await currentUser.related('blockedUsers').detach([targetUser.id])
      session.flash('success', 'Utilisateur débloqué.')
    } else {
      // Bloquer
      await currentUser.related('blockedUsers').attach([targetUser.id])

      // Sécurité : Supprimer les follows mutuels
      await currentUser.related('abonnements').detach([targetUser.id])
      await currentUser.related('abonnes').detach([targetUser.id])

      session.flash('success', 'Utilisateur bloqué.')
    }

    return response.redirect().back()
  }
}
