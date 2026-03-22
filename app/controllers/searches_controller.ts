import type { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'

export default class SearchesController {
  async index({ request, view }: HttpContext) {
    const query = request.input('q')
    let results: User[] = []

    if (query && query.length > 0) {
      results = await User.query()
        .where((builder) => {
          builder
            .where('full_name', 'like', `%${query}%`)
            .where('is_verified', "true")
            .orWhere('pseudo', 'like', `%${query}%`)
        })
        .limit(10)
    }

    return view.render('pages/search_results', { results, query })
  }
}
