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
    'password.reset.step1': { paramsTuple?: []; params?: {} }
    'forgot_password.process_step_1': { paramsTuple?: []; params?: {} }
    'password.reset.step2': { paramsTuple?: []; params?: {} }
    'forgot_password.process_step_2': { paramsTuple?: []; params?: {} }
    'password.reset.step3': { paramsTuple?: []; params?: {} }
    'forgot_password.process_step_3': { paramsTuple?: []; params?: {} }
    'timeline.index': { paramsTuple?: []; params?: {} }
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
    'session.logout': { paramsTuple?: []; params?: {} }
  }
  GET: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.show_step_1': { paramsTuple?: []; params?: {} }
    'new_account.show_step_2': { paramsTuple?: []; params?: {} }
    'new_account.show_step_3': { paramsTuple?: []; params?: {} }
    'session.show_step_1': { paramsTuple?: []; params?: {} }
    'session.show_step_2': { paramsTuple?: []; params?: {} }
    'password.reset.step1': { paramsTuple?: []; params?: {} }
    'password.reset.step2': { paramsTuple?: []; params?: {} }
    'password.reset.step3': { paramsTuple?: []; params?: {} }
    'timeline.index': { paramsTuple?: []; params?: {} }
    'tweets.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.comments': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'home': { paramsTuple?: []; params?: {} }
    'new_account.show_step_1': { paramsTuple?: []; params?: {} }
    'new_account.show_step_2': { paramsTuple?: []; params?: {} }
    'new_account.show_step_3': { paramsTuple?: []; params?: {} }
    'session.show_step_1': { paramsTuple?: []; params?: {} }
    'session.show_step_2': { paramsTuple?: []; params?: {} }
    'password.reset.step1': { paramsTuple?: []; params?: {} }
    'password.reset.step2': { paramsTuple?: []; params?: {} }
    'password.reset.step3': { paramsTuple?: []; params?: {} }
    'timeline.index': { paramsTuple?: []; params?: {} }
    'tweets.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.comments': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.edit': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'tweets.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'new_account.process_step_1': { paramsTuple?: []; params?: {} }
    'new_account.process_step_2': { paramsTuple?: []; params?: {} }
    'new_account.process_step_3': { paramsTuple?: []; params?: {} }
    'session.process_step_1': { paramsTuple?: []; params?: {} }
    'session.process_step_2': { paramsTuple?: []; params?: {} }
    'forgot_password.process_step_1': { paramsTuple?: []; params?: {} }
    'forgot_password.process_step_2': { paramsTuple?: []; params?: {} }
    'forgot_password.process_step_3': { paramsTuple?: []; params?: {} }
    'tweets.store': { paramsTuple?: []; params?: {} }
    'comments.store': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'likes.toggle': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retweets.index': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'retweets.toggle': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'session.logout': { paramsTuple?: []; params?: {} }
  }
  PUT: {
    'tweets.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'tweets.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'comments.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}