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
    'timeline.store': { paramsTuple?: []; params?: {} }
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
    'timeline.store': { paramsTuple?: []; params?: {} }
    'session.logout': { paramsTuple?: []; params?: {} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}