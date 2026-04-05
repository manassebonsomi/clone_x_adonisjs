import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.show_step_1': { paramsTuple?: []; params?: {} }
    'new_account.process_step_1': { paramsTuple?: []; params?: {} }
    'new_account.show_step_2': { paramsTuple?: []; params?: {} }
    'new_account.process_step_2': { paramsTuple?: []; params?: {} }
    'new_account.show_step_3': { paramsTuple?: []; params?: {} }
    'new_account.process_step_3': { paramsTuple?: []; params?: {} }
    'session.show_step_1': { paramsTuple?: []; params?: {} }
    'session.process_step_1': { paramsTuple?: []; params?: {} }
    'session.show_step_2': { paramsTuple?: []; params?: {} }
    'session.process_step_2': { paramsTuple?: []; params?: {} }
    'session.show_step_3': { paramsTuple?: []; params?: {} }
    'session.process_step_3': { paramsTuple?: []; params?: {} }
    'google.redirect': { paramsTuple?: []; params?: {} }
    'google_auth.callback': { paramsTuple?: []; params?: {} }
    'password.reset.step1': { paramsTuple?: []; params?: {} }
    'forgot_passwords.process_step_1': { paramsTuple?: []; params?: {} }
    'password.reset.step2': { paramsTuple?: []; params?: {} }
    'forgot_passwords.process_step_2': { paramsTuple?: []; params?: {} }
    'password.reset.step3': { paramsTuple?: []; params?: {} }
    'forgot_passwords.process_step_3': { paramsTuple?: []; params?: {} }
    'timelines.index': { paramsTuple?: []; params?: {} }
    'tweets.store': { paramsTuple?: []; params?: {} }
    'tweets.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.comments': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'likes.toggle': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retweets.index': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retweets.toggle': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retweets.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.follow': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.followers': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.following': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'profile.edit': { paramsTuple?: []; params?: {} }
    'profile.show': { paramsTuple?: [ParamValue?]; params?: {'id'?: ParamValue} }
    'profile.update': { paramsTuple?: []; params?: {} }
    'profile.togglePrivacy': { paramsTuple?: []; params?: {} }
    'search.show': { paramsTuple?: []; params?: {} }
    'search.index': { paramsTuple?: []; params?: {} }
    'follow_requests.index': { paramsTuple?: []; params?: {} }
    'follow_requests.accept': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'follow_requests.reject': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.block': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'blocks.index': { paramsTuple?: []; params?: {} }
    'hashtags.show': { paramsTuple: [ParamValue]; params: {'name': ParamValue} }
    'messages.index': { paramsTuple?: []; params?: {} }
    'messages.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'messages.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'session.logout': { paramsTuple?: []; params?: {} }
    'groks.generate': { paramsTuple?: []; params?: {} }
    'groks.hashtags': { paramsTuple?: []; params?: {} }
    'groks.analyze': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.show_step_1': { paramsTuple?: []; params?: {} }
    'new_account.show_step_2': { paramsTuple?: []; params?: {} }
    'new_account.show_step_3': { paramsTuple?: []; params?: {} }
    'session.show_step_1': { paramsTuple?: []; params?: {} }
    'session.show_step_2': { paramsTuple?: []; params?: {} }
    'session.show_step_3': { paramsTuple?: []; params?: {} }
    'google.redirect': { paramsTuple?: []; params?: {} }
    'google_auth.callback': { paramsTuple?: []; params?: {} }
    'password.reset.step1': { paramsTuple?: []; params?: {} }
    'password.reset.step2': { paramsTuple?: []; params?: {} }
    'password.reset.step3': { paramsTuple?: []; params?: {} }
    'timelines.index': { paramsTuple?: []; params?: {} }
    'tweets.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.comments': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.followers': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.following': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'profile.edit': { paramsTuple?: []; params?: {} }
    'profile.show': { paramsTuple?: [ParamValue?]; params?: {'id'?: ParamValue} }
    'search.show': { paramsTuple?: []; params?: {} }
    'search.index': { paramsTuple?: []; params?: {} }
    'follow_requests.index': { paramsTuple?: []; params?: {} }
    'blocks.index': { paramsTuple?: []; params?: {} }
    'hashtags.show': { paramsTuple: [ParamValue]; params: {'name': ParamValue} }
    'messages.index': { paramsTuple?: []; params?: {} }
    'messages.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'groks.analyze': { paramsTuple?: []; params?: {} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.show_step_1': { paramsTuple?: []; params?: {} }
    'new_account.show_step_2': { paramsTuple?: []; params?: {} }
    'new_account.show_step_3': { paramsTuple?: []; params?: {} }
    'session.show_step_1': { paramsTuple?: []; params?: {} }
    'session.show_step_2': { paramsTuple?: []; params?: {} }
    'session.show_step_3': { paramsTuple?: []; params?: {} }
    'google.redirect': { paramsTuple?: []; params?: {} }
    'google_auth.callback': { paramsTuple?: []; params?: {} }
    'password.reset.step1': { paramsTuple?: []; params?: {} }
    'password.reset.step2': { paramsTuple?: []; params?: {} }
    'password.reset.step3': { paramsTuple?: []; params?: {} }
    'timelines.index': { paramsTuple?: []; params?: {} }
    'tweets.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.comments': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.followers': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.following': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'profile.edit': { paramsTuple?: []; params?: {} }
    'profile.show': { paramsTuple?: [ParamValue?]; params?: {'id'?: ParamValue} }
    'search.show': { paramsTuple?: []; params?: {} }
    'search.index': { paramsTuple?: []; params?: {} }
    'follow_requests.index': { paramsTuple?: []; params?: {} }
    'blocks.index': { paramsTuple?: []; params?: {} }
    'hashtags.show': { paramsTuple: [ParamValue]; params: {'name': ParamValue} }
    'messages.index': { paramsTuple?: []; params?: {} }
    'messages.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'groks.analyze': { paramsTuple?: []; params?: {} }
  }
  POST: {
    'new_account.process_step_1': { paramsTuple?: []; params?: {} }
    'new_account.process_step_2': { paramsTuple?: []; params?: {} }
    'new_account.process_step_3': { paramsTuple?: []; params?: {} }
    'session.process_step_1': { paramsTuple?: []; params?: {} }
    'session.process_step_2': { paramsTuple?: []; params?: {} }
    'session.process_step_3': { paramsTuple?: []; params?: {} }
    'forgot_passwords.process_step_1': { paramsTuple?: []; params?: {} }
    'forgot_passwords.process_step_2': { paramsTuple?: []; params?: {} }
    'forgot_passwords.process_step_3': { paramsTuple?: []; params?: {} }
    'tweets.store': { paramsTuple?: []; params?: {} }
    'comments.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'likes.toggle': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retweets.index': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retweets.toggle': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.follow': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'profile.togglePrivacy': { paramsTuple?: []; params?: {} }
    'follow_requests.accept': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'follow_requests.reject': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'users.block': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'messages.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'session.logout': { paramsTuple?: []; params?: {} }
    'groks.generate': { paramsTuple?: []; params?: {} }
    'groks.hashtags': { paramsTuple?: []; params?: {} }
  }
  PUT: {
    'tweets.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'profile.update': { paramsTuple?: []; params?: {} }
  }
  DELETE: {
    'tweets.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retweets.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}