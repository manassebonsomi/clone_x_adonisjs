import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'

export default class extends BaseSeeder {
  async run() {
    const email = 'test@example.com'
    const password = 'admin1234'
    const user = await User.findBy('email', email)

    if (user) {
      user.merge({ name: 'TEST TEST', password })
      await user.save()
    } else {
      await User.create({
        name: 'TEST TEST',
        email,
        password,
      })
    }
  }
}
