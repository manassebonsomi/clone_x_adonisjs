import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'

export default class extends BaseSeeder {
  async run() {
    const email = 'michel.buhendwa@example.com'
    const password = 'admin1234'
    const user = await User.findBy('email', email)

    if (user) {
      user.merge({ name: 'MICHEL BUHENDWA', password })
      await user.save()
    } else {
      await User.create({
        name: 'MICHEL BUHENDWA',
        email,
        password,
      })
    }
  }
}
