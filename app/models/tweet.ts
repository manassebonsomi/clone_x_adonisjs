import { DateTime } from 'luxon'
import { BaseModel, column, belongsTo } from '@adonisjs/lucid/orm'
import type { BelongsTo } from '@adonisjs/lucid/types/relations'
import User from '#models/user'

export default class Tweet extends BaseModel {
  // public static table = 'tweets'

  @column({ isPrimary: true })
  declare id: number

  @column()
  declare contenu: string

  @column.dateTime({ autoCreate: true, columnName: 'date_publication' })
  declare datePublicationt: DateTime

  @column()
  declare id_user: number

  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>
}
