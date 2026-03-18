import { DateTime } from 'luxon'
import { BaseModel, column, hasMany } from '@adonisjs/lucid/orm'
import type { HasMany } from '@adonisjs/lucid/types/relations'
import Tweet from '#models/tweet'

export default class User extends BaseModel {
  // public static table = 'users'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare full_name: string

  @column()
  declare pseudo: string

  @column()
  declare email: string

  @column()
  declare phone: string | null

  @column()
  declare bio: string | null

  @column()
  declare adress: string | null

  @column({ serializeAs: null })
  declare password: string

  @column()
  declare is_verified: boolean

  @column()
  declare token_verification: string | null

  @column.dateTime({ columnName: 'token_verification_expires_at' })
  declare tokenVerificationExpiresAt: DateTime | null

  @column.dateTime({ autoCreate: true, columnName: 'date_creation' })
  declare dateCreation: DateTime

  @hasMany(() => Tweet)
  declare tweets: HasMany<typeof Tweet>
}
