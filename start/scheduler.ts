import scheduler from 'adonisjs-scheduler/services/main'
import { purgeUnverifiedAccounts } from '#tasks/purge_accounts_task'

scheduler.command('inspire').everyFiveSeconds()

scheduler.call(purgeUnverifiedAccounts).hourly()