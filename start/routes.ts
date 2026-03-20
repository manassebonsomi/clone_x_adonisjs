import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'
import ForgotPasswordController from '#controllers/forgot_passwords_controller'
import TimelineController from '#controllers/timelines_controller'
import TweetsController from '#controllers/tweets_controller'
import LikesController from '#controllers/likes_controller'
import RetweetsController from '#controllers/retweets_controller'
import CommentsController from '#controllers/comments_controller'

router.on('/').render('pages/home').as('home')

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
  }).use(middleware.guest())

  router.group(() => {
    router.get('/password/reset', [ForgotPasswordController, 'showStep1']).as('password.reset.step1')
    router.post('/password/reset', [ForgotPasswordController, 'processStep1'])
    router.get('/password/reset/verify', [ForgotPasswordController, 'showStep2']).as('password.reset.step2')
    router.post('/password/reset/verify', [ForgotPasswordController, 'processStep2'])
    router.get('/password/reset/new', [ForgotPasswordController, 'showStep3']).as('password.reset.step3')
    router.post('/password/reset/new', [ForgotPasswordController, 'processStep3'])
  }).use(middleware.guest())

router
  .group(() => {
    // router.get('accueil', [controllers.NewAccount, 'accueil'])
    router.get('home', [TimelineController, 'index'])

    router.post('/tweets', [TweetsController, 'store'])
    router.get('/tweets/:id/edit', [TweetsController, 'edit'])
    router.put('/tweets/:id', [TweetsController, 'update'])
    router.delete('/tweets/:id', [TweetsController, 'destroy'])


    router.get('/tweets/:id/comments', [CommentsController, 'comments'])
    router.post('/tweets/:id/comments', [CommentsController, 'store'])
    router.get('/comments/:id/edit', [CommentsController, 'edit'])
    router.put('/comments/:id', [CommentsController, 'update'])
    router.delete('/comments/:id', [CommentsController, 'destroy'])

    router.post('/tweets/:id/like', [LikesController, 'toggle'])

    router.get('/tweets/:id', [RetweetsController, 'show']).as('tweets.show')
    router.post('/tweets/:id', [RetweetsController, 'index'])
    router.post('/tweets/:id/retweet', [RetweetsController, 'toggle'])

    router.post('logout', [controllers.Session, 'logout'])
  }).use(middleware.auth())
