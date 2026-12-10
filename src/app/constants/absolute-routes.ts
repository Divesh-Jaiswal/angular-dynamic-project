/**
 * @ABS === ABSOLUTE
 */

import * as routes from "./routes";
export const ABS_ACCOUNT_LOGIN = `/${routes.ACCOUNT}/${routes.LOGIN}`;
export const ABS_FORGOT_PASSWORD = `/${routes.ACCOUNT}/${routes.FORGOT_PASSWORD}`;
export const ABS_RESET_PASSWORD = `/${routes.ACCOUNT}/${routes.RESET_PASSWORD}`;
export const ABS_DASHBOARD = `/${routes.DASHBOARD}`;

/**
 * @PROFILE_ABSOLUTE_ROUTE
 */
export const ABS_PROFILE = `/${routes.PROFILE.path}`;

export const ABS_PROFILE_EDIT = `/${routes.PROFILE.path}/${routes.EDIT.path}`;

/**
 * @USERS_MODULE_ABSOLUTE_ROUTE
 */
export const ABS_USER_MANAGEMENT = `/${routes.USER_MANAGEMENT.path}`;
export const ABS_USER_DETAILS_MANAGEMENT = `/${routes.USER_MANAGEMENT_DETAILS.path}`;

/**
 * @HOTEL_MODULE_ABSOLUTE_ROUTE
 */
export const ABS_HOTEL_MANAGEMENT = `/${routes.HOTEL_MANAGEMENT.path}`;

/**
 * @MENU_MODULE_ABSOLUTE_ROUTE
 */
export const ABS_MENU_MANAGEMENT = `/${routes.MENU_MANAGEMENT.path}`;

/**
 * @EVENT_MODULE_ABSOLUTE_ROUTE
 */
export const ABS_EVENT_MANAGEMENT = `/${routes.EVENT_MANAGEMENT.path}`;

/**
 * @CMS_MODULE_ABSOLUTE_ROUTE
 */
export const ABS_STATIC_MANAGEMENT_CUSTOMER = `/${routes.STATIC_CONTENT_CUSTOMER.path}`;
export const ABS_STATIC_MANAGEMENT_BUSINESS = `/${routes.STATIC_CONTENT_BUSINESS.path}`;

/**
 * @NOTIFICATION_MODULE_ABSOLUTE_ROUTE
 */
export const ABS_NOTIFICATION = `/${routes.NOTIFICATION.path}`;









