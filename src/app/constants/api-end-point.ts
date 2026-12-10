const USER_BASE: string = 'api/v1';
const ADMIN_BASE: string = 'api/v1/admin';

/**
 * @ACCOUNT_RELATED_END_POINTS
 */
export const LOGIN_API = `${USER_BASE}/login`;
export const LOGOUT_API = `${USER_BASE}/logout`;
export const FORGOT_PASSWORD_API = `${USER_BASE}/forgot-password`;
export const PROFILE = `${USER_BASE}/profile`;
export const RESET_PASSWORD_API = `${USER_BASE}/reset-password`;
export const CHANGE_PASSWORD_API = `${USER_BASE}/change-password`;

/**
 * @CMS_RELATED_END_POINTS
 */
export const STATIC_CONTENT: string = `${USER_BASE}/content`;
export const STATIC_CONTENT_FAQS: string = `${USER_BASE}/faq`;

/**
 * @USER_MANAGEMENT_RELATED_END_POINTS
 */
export const USERS_API = `${USER_BASE}/users`;
export const USER_DETAIL_API = `${USER_BASE}/user-details`;

/**
 * @USER_MANAGEMENT_COMPANY_RELATED_END_POINTS
 */
export const COMPANY_API = `${USER_BASE}/company`;
export const COMPANY_DETAILS_API = `${USER_BASE}/company-details`;


/**
 * @MEDIA_RELATED_END_POINTS
 */
export const MEDIA_UPLOAD:string = `${USER_BASE}/media-upload`;

/**
 * @HOTELS_RELATED_END_POINTS
 */
export const HOTELS:string = `${USER_BASE}/hotel/`;
export const ADD_HOTEL:string = `${USER_BASE}/hotel/save`;
export const HOTEL_DETAILS = `${USER_BASE}/hotel/{hotelId}`;
export const HOTEL_STATUS = `${USER_BASE}/hotel/status`;
export const HOTEL_AMENITIES = `${USER_BASE}/hotel/services`;
export const PRICE_DETAILS = `${USER_BASE}/price-details`;

/**
 * @HOTELS_MENU_RELATED_END_POINTS
 */
export const HOTEL_MENU:string = `${ADMIN_BASE}/menu`;
export const HOTEL_MENU_DETAILS:string = `${ADMIN_BASE}/menu-details`;
export const HOTEL_MENU_STATUS:string = `${ADMIN_BASE}/menu/status`;

/**
 * @EVENT_RELATED_END_POINTS
 */
export const EVENT:string = `${USER_BASE}/event`;
export const ADD_EVENT:string = `${USER_BASE}/event/save`;
export const EVENT_DETAILS:string = `${ADMIN_BASE}/event-details`;
export const EVENT_STATUS:string = `${ADMIN_BASE}/event/status`;

/**
 * @NOTIFICATION_RELATED_END_POINTS
 */
export const NOTIFICATION:string = `${ADMIN_BASE}/notification`;

/**
 * @HELP_AND_SUPPORT_RELATED_END_POINTS
 */
export const HELP_SUPPORT:string = `${USER_BASE}/help-support`;