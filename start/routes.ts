import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'
import SearchesController from '#controllers/searches_controller'
import BlocksController from '#controllers/blocks_controller'
import HashtagsController from '#controllers/hashtags_controller'
import FollowRequestsController from '#controllers/follow_requests_controller'
import GrokController from '#controllers/groks_controller'
import GoogleAuthController from '#controllers/google_auths_controller'
import MessagesController from '#controllers/messages_controller'

router.on('/').render('pages/home').as('home').use(middleware.guest())

router
  .group(() => {
    router.get('signup/s1', [controllers.NewAccount, 'showStep1'])
    router.post('signup/e1', [controllers.NewAccount, 'processStep1'])
    router.get('signup/s2', [controllers.NewAccount, 'showStep2'])
    router.post('signup/e2', [controllers.NewAccount, 'processStep2'])
    router.get('signup/s3', [controllers.NewAccount, 'showStep3'])
    router.post('signup/e3', [controllers.NewAccount, 'processStep3'])

    router.get('login/s1', [controllers.Session, 'showStep1'])
    router.post('login/e1', [controllers.Session, 'processStep1'])
    router.get('login/s2', [controllers.Session, 'showStep2'])
    router.post('login/e2', [controllers.Session, 'processStep2'])
    router.get('login/s3', [controllers.Session, 'showStep3'])
    router.post('login/e3', [controllers.Session, 'processStep3'])

    router.get('/google/redirect', [GoogleAuthController, 'redirect']).as('google.redirect')
    router.get('/google/callback', [GoogleAuthController, 'callback'])
  }).use(middleware.guest())

  router.group(() => {
    router.get('/password/reset', [controllers.ForgotPasswords, 'showStep1']).as('password.reset.step1')
    router.post('/password/reset', [controllers.ForgotPasswords, 'processStep1'])
    router.get('/password/reset/verify', [controllers.ForgotPasswords, 'showStep2']).as('password.reset.step2')
    router.post('/password/reset/verify', [controllers.ForgotPasswords, 'processStep2'])
    router.get('/password/reset/new', [controllers.ForgotPasswords, 'showStep3']).as('password.reset.step3')
    router.post('/password/reset/new', [controllers.ForgotPasswords, 'processStep3'])
  }).use(middleware.guest())

router
  .group(() => {
    // router.get('accueil', [controllers.NewAccount, 'accueil'])
    router.get('home', [controllers.Timelines, 'index'])

    router.post('/tweets', [controllers.Tweets, 'store'])
    router.get('/tweets/:id/edit', [controllers.Tweets, 'edit'])
    router.put('/tweets/:id', [controllers.Tweets, 'update'])
    router.delete('/tweets/:id', [controllers.Tweets, 'destroy'])

    router.get('/tweets/:id/comments', [controllers.Comments, 'comments'])
    router.post('/tweets/:id/comments', [controllers.Comments, 'store'])
    router.get('/comments/:id/edit', [controllers.Comments, 'edit'])
    router.put('/comments/:id', [controllers.Comments, 'update'])
    router.delete('/comments/:id', [controllers.Comments, 'destroy'])

    router.post('/tweets/:id/like', [controllers.Likes, 'toggle'])

    router.get('/tweets/:id', [controllers.Retweets, 'show']).as('tweets.show')
    router.post('/tweets/:id', [controllers.Retweets, 'index'])
    router.post('/tweets/:id/retweet', [controllers.Retweets, 'toggle'])
    router.delete('/retweets/:id', [controllers.Retweets, 'destroy'])

    router.post('/users/:id/follow', [controllers.Follows, 'store']).as('users.follow')
    router.get('/users/:id/followers', [controllers.Follows, 'followers']).as('users.followers')
    router.get('/users/:id/following', [controllers.Follows, 'following']).as('users.following')

    router.get('/profile/edit', [controllers.Profile, 'edit']).as('profile.edit')
    router.get('/profile/:id?', [controllers.Profile, 'show']).as('profile.show')
    router.put('/profile/edit', [controllers.Profile, 'update']).as('profile.update')
    router.post('/profile/privacy', [controllers.Profile, 'togglePrivacy']).as('profile.togglePrivacy')

    router.get('/find', [SearchesController, 'show']).as('search.show')
    router.get('/search', [SearchesController, 'index']).as('search.index')

    router.get('/follow-requests', [FollowRequestsController, 'index']).as('follow_requests.index')
    router.post('/follow-requests/:id/accept', [FollowRequestsController, 'accept']).as('follow_requests.accept')
    router.post('/follow-requests/:id/reject', [FollowRequestsController, 'reject']).as('follow_requests.reject')

    router.post('/users/:id/block', [BlocksController, 'store']).as('users.block')
    router.get('/settings/blocks', [BlocksController, 'index']).as('blocks.index')

    router.get('/tags/:name', [HashtagsController, 'show']).as('hashtags.show')

    router.get('/messages', [MessagesController, 'index']).as('messages.index')
    router.get('/messages/:id', [MessagesController, 'show']).as('messages.show')
    router.post('/messages/:id', [MessagesController, 'store']).as('messages.store')

    router.post('logout', [controllers.Session, 'logout'])
  }).use(middleware.auth())

router.group(() => {
  router.post('/grok/generate', [GrokController, 'generate'])
  router.post('/grok/hashtags', [GrokController, 'hashtags'])
  router.get('/grok/analyze', [GrokController, 'analyze'])
}).prefix('ai').use(middleware.auth())
