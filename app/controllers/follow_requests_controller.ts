import { HttpContext } from '@adonisjs/core/http'
import db from '@adonisjs/lucid/services/db'
import FollowRequest from '#models/follow_request'
import { DateTime } from 'luxon'

export default class FollowRequestsController {

  async index({ auth, view }: HttpContext) {
    // On récupère l'utilisateur connecté (le destinataire des demandes)
    const user = auth.user!

    const requests = await FollowRequest.query()
      .where('followingId', user.id)
      .preload('follower')
      .orderBy('createdAt', 'desc')

    const requestsResult = await user
      .related('receivedFollowRequests')
      .query()
      .count('* as total')

    const requestsCount = requestsResult[0].$extras.total

    // On retourne la vue avec les données
    return view.render('pages/follow_requests', {
      requests,
      requestsCount
    })
  }

  async accept({ params, auth, response, session }: HttpContext) {
    const requestId = params.id
    const user = auth.user!

    // Trouver la requête et vérifier qu'elle est bien destinée à l'utilisateur connecté
    const request = await FollowRequest.query()
      .where('id', requestId)
      .where('followingId', user.id)
      .first()

    if (!request) {
      session.flash('error', 'Demande introuvable ou déjà traitée.')
      return response.redirect().back()
    }

    await db.table('follows').insert({
      id_follower: request.followerId,
      id_following: user.id,
      date_follow: DateTime.now().toSQL()
    })

      await request.delete()

    session.flash('success', 'Demande acceptée !')
    return response.redirect().back()
  }


  async reject({ params, auth, response, session }: HttpContext) {
    const requestId = params.id
    const user = auth.user!

    const request = await FollowRequest.query()
      .where('id', requestId)
      .where('followingId', user.id)
      .first()

    if (!request) {
      session.flash('error', 'Demande introuvable.')
      return response.redirect().back()
    }

    // supprimer la demande
    await request.delete()

    session.flash('success', 'Demande rejetée.')
    return response.redirect().back()
  }
}
