// app/services/upload_service.ts
import app from '@adonisjs/core/services/app'
import { MultipartFile } from '@adonisjs/core/bodyparser'
import { randomUUID } from 'node:crypto'
import fs from 'node:fs/promises'

export default class UploadService {
  /**
   * Enregistre un avatar sur le disque
   */
  async uploadAvatar(file: MultipartFile): Promise<string> {
    // Générer un nom unique pour éviter les collisions (ex: cuid_originalName.jpg)
    const fileName = `${randomUUID()}_${file.clientName}`

    // Déplacer le fichier vers /uploads/avatars
    // Adonis configurera automatiquement le dossier comme public si nécessaire
    await file.move(app.makePath('uploads/avatars'), {
      name: fileName,
      overwrite: true,
    })

    return fileName
  }

  /**
   * Supprime l'ancien avatar du disque pour ne pas gaspiller de l'espace
   */
  async deleteAvatar(fileName: string) {
    const filePath = app.makePath('public/uploads/avatars', fileName)
    try {
      await fs.unlink(filePath)
    } catch (error) {
      // Le fichier n'existe peut-être déjà plus, on ignore silencieusement
    }
  }
}
