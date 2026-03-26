import type { HttpContext } from '@adonisjs/core/http'
import Tweet from '#models/tweet'
import stringHelpers from '@adonisjs/core/helpers/string'
import Media from '#models/media'
import Hashtag from '#models/hashtag'
import app from '@adonisjs/core/services/app'
import fs from 'node:fs/promises'
import { validation } from '#validators/contenuValidation'

export default class TweetsController {

    async store({ request, response, auth, session }: HttpContext) {

    // Validation du contenu
    /*
    const validation = vine.compile(
      vine.object({
        contenu: vine.string().trim().minLength(2).maxLength(280),
      })
    )
    */

    let payload: { contenu: string; }
    try {
       payload = await request.validateUsing(validation)
    } catch (error){
      session.flash('error.contenu', 'Contenu Invalide.')
      return response.redirect().back()
      }
    //  Création du tweet lié à l'utilisateur connecté
    /*
    await Tweet.create({
      contenu: payload.contenu,
      idUser: auth.user!.id,
    })
      */

    const tweet = new Tweet()
    tweet.contenu = payload.contenu
    tweet.idUser = auth.user!.id
    await tweet.save()

    // --- LOGIQUE DES HASHTAGS ---
  // Regex pour trouver les mots commençant par #
  const tags = payload.contenu.match(/#(\w+)/g)

    if (tags) {
      const hashtagIds = []
      for (let tag of tags) {
        const name = tag.substring(1).toLowerCase() // on retire le # et on passe en minuscule

        // On récupère le hashtag s'il existe, sinon on le crée
        const hashtag = await Hashtag.firstOrCreate({ name }, { name })
        hashtagIds.push(hashtag.id)
      }

      // On lie le tweet aux hashtags via la table pivot (méthode attach de Lucid)
      await tweet.related('hashtags').attach(hashtagIds)
    }

    // Récupération des fichiers (tableau 'medias[]')
    const images = request.files('medias', {
      extnames: ['jpg', 'png', 'jpeg', 'gif', 'webp'],
      size: '5mb',
    })

    // Boucle et enregistrement s'il y a des images
    if (images.length > 0) {
      for (let image of images) {
        if (image.isValid) {
          // Génération d'un nom unique pour éviter les conflits
          const fileName = `${stringHelpers.generateRandom(32)}.${image.extname}`

          // Déplacement physique du fichier
          await image.move(app.makePath('public/uploads/tweets'), {
            name: fileName,
          })

          // Création de l'entrée en base de données
          const media = new Media()
          media.typeMedia = 'image'
          media.urlMedia = `uploads/tweets/${fileName}`
          media.idTweet = tweet.id
          await media.save()
        }
      }
    }

    // Retour à la timeline avec un message de succès
    session.flash('success', 'Votre tweet a été publié !')
    return response.redirect().back()
  }

  async edit({ params, view, response, auth }: HttpContext) {
    const tweet = await Tweet.findOrFail(params.id)

    // Vérification stricte de sécurité
    if (tweet.idUser !== auth.user!.id) {
      return response.unauthorized('Vous ne pouvez pas modifier ce tweet.')
    }

    return view.render('pages/tweets/edit', { tweet })
  }


  async update({ params, request, response, auth, session }: HttpContext) {
    const tweet = await Tweet.findOrFail(params.id)

    // Vérification stricte de sécurité
    if (tweet.idUser !== auth.user!.id) {
      return response.unauthorized('Vous ne pouvez pas modifier ce tweet.')
    }

    /*
    const updateSchema = vine.compile(
      vine.object({
        contenu: vine.string().trim().minLength(1).maxLength(280),
      })
    )
    */

    let payload: { contenu: string; }
    try {
       payload = await request.validateUsing(validation)
    } catch (error){
      session.flash('error.contenu', 'Contenu Invalide.')
        return response.redirect().back()
        }

    tweet.contenu = payload.contenu
    await tweet.save()

     // --- LOGIQUE DES HASHTAGS ---
  // Regex pour trouver les mots commençant par #
  const tags = payload.contenu.match(/#(\w+)/g)

  if (tags) {
    const hashtagIds = []
    for (let tag of tags) {
      const name = tag.substring(1).toLowerCase() // on retire le # et on passe en minuscule

      // On récupère le hashtag s'il existe, sinon on le crée
      const hashtag = await Hashtag.firstOrCreate({ name }, { name })
      hashtagIds.push(hashtag.id)
    }

    // On lie le tweet aux hashtags via la table pivot (méthode attach de Lucid)
    await tweet.related('hashtags').attach(hashtagIds)
  }

    session.flash('success', 'Tweet modifié avec succès !')
    return response.redirect('/home')
  }

  async destroy({ params, response, auth, session }: HttpContext) {
    const tweet = await Tweet.query()
    .where('id', params.id)
    .preload('medias')
    .firstOrFail()

  // Vérification de sécurité
  if (tweet.idUser !== auth.user!.id) {
    return response.unauthorized('Vous ne pouvez pas supprimer ce tweet.')
  }

  try {
    //  Suppression physique des fichiers sur le serveur
    if (tweet.medias && tweet.medias.length > 0) {
      for (const media of tweet.medias) {
        // On construit le chemin absolu vers le fichier dans le dossier public
        const filePath = app.makePath('public', media.urlMedia)

        try {
          // On vérifie si le fichier existe avant de tenter de le supprimer
          await fs.access(filePath)
          await fs.unlink(filePath)
        } catch (e) {
          console.error(`Impossible de supprimer le fichier: ${filePath}`, e)
        }
      }
    }

    // Suppression du tweet
    await tweet.delete()

    session.flash('success', 'Tweet supprimé définitivement.')
  } catch (error) {
    session.flash('error', 'Une erreur est survenue lors de la suppression.')
  }

  return response.redirect().back()
  }
}
