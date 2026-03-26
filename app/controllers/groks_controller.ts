import { HttpContext } from '@adonisjs/core/http'
import GrokService from '#services/grok_service'
import Tweet from '#models/tweet'

export default class GroksController {
  private grokService = new GrokService()

  // Générer un tweet
  async generate({ request, response }: HttpContext) {
    const topic = request.input('topic')
    const generatedText = await this.grokService.generateTweet(topic)
    return response.json({ text: generatedText })
  }

  // Suggérer des hashtags
  async hashtags({ request, response }: HttpContext) {
    const content = request.input('content')
    const hashtags = await this.grokService.suggestHashtags(content)
    return response.json({ hashtags })
  }
}
