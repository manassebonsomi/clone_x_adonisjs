import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'
import vine from '@vinejs/vine'
import mail from '@adonisjs/mail/services/main'
import VerifyEmailNotification from '#mails/verify_email_notification'

type ValidationErrorItem = {
  field: string
  message: string
}

function normalizeErrors(error: unknown): ValidationErrorItem[] {
  const maybeMessages = (error as { messages?: unknown })?.messages
  if (Array.isArray(maybeMessages)) {
    return maybeMessages as ValidationErrorItem[]
  }
  const nested = (maybeMessages as { errors?: unknown })?.errors
  if (Array.isArray(nested)) {
    return nested as ValidationErrorItem[]
  }
  return []
}

function mapErrors(errors: ValidationErrorItem[]) {
  return errors.reduce<Record<string, string>>((acc, item) => {
    acc[item.field] = item.message
    return acc
  }, {})
}

export default class NewAccountController {

  async showStep1({ view }: HttpContext) {
    return view.render('pages/auth/signup/signup_step_1')
  }

  public async accueil({ view, auth }: HttpContext) {
    const user = auth.user!
    await user
    return view.render('pages/accueil')
  }

  async processStep1({ request, session, response, view }: HttpContext) {
    const step1Schema = vine.compile(
      vine.object({
        fullname: vine.string().trim().minLength(3).maxLength(100),
        email: vine.string().email().normalizeEmail().unique({
          table: 'users',
          column: 'email'
        }),
      })
    )

    let payload: { fullname: string; email: string; }
    try {
      payload = await request.validateUsing(step1Schema)
    } catch (error) {
      const errors = normalizeErrors(error)
      return response.status(422).send(
        await view.render('pages/auth/signup/signup_step_1', {
          errors,
          errorMap: mapErrors(errors),
          values: request.only(['fullname', 'email']),
        })
      )
     }

    const existingUser = await User.findBy('email', payload.email)

      if (existingUser) {
        const message = 'Cet email est deja utilisé'
        return response.status(422).send(
        await view.render('pages/auth/signup/signup_step_1', {
          errors: [{ field: 'email', message }],
          errorMap: { email: message },
          values: request.only(['fullname', 'email']),
        })
      )
      }

    // Génération d'un code OTP numérique à 6 chiffres
    const otpCode = Math.floor(100000 + Math.random() * 900000).toString()

    // Stockage en session
    session.put('register_data', { nom: payload.fullname, email: payload.email })
    session.put('register_otp', otpCode)
    session.put('otp_verified', false) // Sécurité pour l'étape 3

    const info = { email: payload.email, name: payload.fullname, code: otpCode }
    await mail.send(new VerifyEmailNotification(info))

    return response.redirect('/signup/s2')
  }

  async showStep2({ view, session, response }: HttpContext) {
    if (!session.has('register_data')) {
      return response.redirect('/signup/s1')
    }
    const email = session.get('register_data').email
    return view.render('pages/auth/signup/signup_step_2', { email })
  }

  async processStep2({ request, session, response }: HttpContext) {
    const step2Schema = vine.compile(
      vine.object({
        code: vine.string().fixedLength(6)
      })
    )

    let payload: { code: string; }
    try {
      payload = await request.validateUsing(step2Schema)
    } catch (error) {
      session.flash('errors.code', 'Le code de vérification est incorrect.')
      return response.redirect().back()
    }

    const expectedCode = session.get('register_otp')

    if (payload.code !== expectedCode) {
      session.flash('errors.code', 'Le code de vérification est incorrect.')
      return response.redirect().back()
    }

    // Le code est bon, on autorise le passage à l'étape 3
    session.put('otp_verified', true)
    return response.redirect('/signup/s3')
  }

  async showStep3({ view, session, response }: HttpContext) {
    // On s'assure que l'utilisateur a bien validé son email
    if (!session.get('otp_verified')) {
      return response.redirect('/signup/s1')
    }
    return view.render('pages/auth/signup/signup_step_3')
  }

  async processStep3({ request, session, response, auth }: HttpContext) {
    if (!session.get('otp_verified') || !session.has('register_data')) {
      return response.redirect('/signup/s1')
    }

    const step3Schema = vine.compile(
      vine.object({
       /*
        pseudo: vine.string().trim().minLength(3).maxLength(50).unique({
          table: 'users',
          column: 'pseudo'
        }), */
        password: vine.string().minLength(8)
      })
    )

    let payload: { password: string; }

    try {
      payload = await request.validateUsing(step3Schema)
    } catch (error) {
      session.flash('error.password', 'Le mot de passe doit contenir au moins 8 caractères.')
      return response.redirect().back()
      }

    const userData = session.get('register_data')

    try {
      // Création en base de données
      const utilisateur = await User.create({
        name: userData.nom,
        email: userData.email,
       // pseudo: payload.pseudo,
        password: payload.password
      })

      // Nettoyage complet de la session
      session.forget('register_data')
      session.forget('register_otp')
      session.forget('otp_verified')

      // Connexion automatique
      await auth.use('web').login(utilisateur)

      return response.redirect('/accueil')

    } catch (error) {
      session.flash('error.compte', 'Erreur lors de la création du compte.')
      return response.redirect().back()
    }
  }

}
