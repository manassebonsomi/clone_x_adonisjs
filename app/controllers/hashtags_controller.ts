import type { HttpContext } from '@adonisjs/core/http'
import Hashtag from '#models/hashtag'

export default class HashtagsController {

  async show({ params, view }: HttpContext) {
    const tagName = params.name.toLowerCase()
    const tag = await Hashtag.query()
      .where('name', tagName)
      .preload('tweets', (query) => {
        query.preload('user').preload('medias').withCount('likes')
      })
      .firstOrFail()

    return view.render('pages/hashtags/show', {
      tweets: tag.tweets,
      tagName: params.name
    })
  }

}
