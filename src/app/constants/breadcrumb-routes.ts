/**
 * @BC === BREADCRUMB
 */
import * as route from 'src/app/constants/absolute-routes';
/**
 * @DASHBOARD_MODULE_BREADCRUMB_ROUTE
 */
export const BC_DASHBOARD = [{ path: route.ABS_DASHBOARD, label: "Dashboard" }];

/**
 * @PROFILE_BREADCRUMB_ROUTE
 */
export const BC_PROFILE = [{ path: route.ABS_PROFILE, label: "Super Admin Profile"}];

/**
 * @USERS_MODULE_BREADCRUMB_ROUTE
 */
export const BC_USERS = [{ path: route.ABS_USER_MANAGEMENT, label: "User Management" }];
export const BC_USERS_CUSTOMERS = [{ path: route.ABS_USER_MANAGEMENT, label: "User Management > Customers" }];
export const BC_USERS_COMPANIES = [{ path: route.ABS_USER_MANAGEMENT, label: "User Management > Companies" }];
export const BC_USERS_DETAILS = [...BC_USERS_CUSTOMERS,{ path: route.ABS_USER_DETAILS_MANAGEMENT, label: 'View Details' }];
export const BC_BUSINESS_DETAILS = [...BC_USERS_COMPANIES,{ path: route.ABS_USER_DETAILS_MANAGEMENT, label: 'View Details' }];


/**
 * @HELP_SUPPORT_MODULE_BREADCRUMB_ROUTE
 */
export const BC_HELP_SUPPORT = [{ path: route.ABS_HOTEL_MANAGEMENT, label: "Help & Support" }];

/**
 * @CMS_MODULE_CUSTOMER_BREADCRUMB_ROUTE
 */
export const BC_CMS_CUSTOMER = [{ path: route.ABS_STATIC_MANAGEMENT_CUSTOMER, label: 'CMS Management > Customer' }];
export const BC_EDIT_PRIVACY_POLICY_CUSTOMER = [...BC_CMS_CUSTOMER,{ path: route.ABS_STATIC_MANAGEMENT_CUSTOMER, label: 'Edit Privacy Policy' }];
export const BC_EDIT_TERMS_CONDITION_CUSTOMER = [...BC_CMS_CUSTOMER,{ path: route.ABS_STATIC_MANAGEMENT_CUSTOMER, label: 'Edit Terms and Conditions' }];
export const BC_EDIT_BILLING_TERMS_CUSTOMER = [...BC_CMS_CUSTOMER,{ path: route.ABS_STATIC_MANAGEMENT_CUSTOMER, label: 'Edit Billing Terms' }];
export const BC_EDIT_HELP_AND_SUPPORT_CUSTOMER = [...BC_CMS_CUSTOMER,{ path: route.ABS_STATIC_MANAGEMENT_CUSTOMER, label: 'Edit Help & Support' }];
export const BC_EDIT_FAQS_CUSTOMER= [...BC_CMS_CUSTOMER,{ path: route.ABS_STATIC_MANAGEMENT_CUSTOMER, label: 'Edit FAQ' }];
export const BC_ADD_FAQS_CUSTOMER= [...BC_CMS_CUSTOMER,{ path: route.ABS_STATIC_MANAGEMENT_CUSTOMER, label: 'Add FAQ' }];


/**
 * @CMS_MODULE_BUSINESS_BREADCRUMB_ROUTE
 */
export const BC_CMS_BUSINESS = [{ path: route.ABS_STATIC_MANAGEMENT_BUSINESS, label: 'CMS Management > Business' }];
export const BC_EDIT_PRIVACY_POLICY_BUSINESS = [...BC_CMS_BUSINESS,{ path: route.ABS_STATIC_MANAGEMENT_BUSINESS, label: 'Edit Privacy Policy' }];
export const BC_EDIT_TERMS_CONDITION_BUSINESS = [...BC_CMS_BUSINESS,{ path: route.ABS_STATIC_MANAGEMENT_BUSINESS, label: 'Edit Terms and Conditions' }];
export const BC_EDIT_BILLING_TERMS_BUSINESS = [...BC_CMS_BUSINESS,{ path: route.ABS_STATIC_MANAGEMENT_BUSINESS, label: 'Edit Billing Terms' }];
export const BC_EDIT_HELP_AND_SUPPORT_BUSINESS = [...BC_CMS_BUSINESS,{ path: route.ABS_STATIC_MANAGEMENT_BUSINESS, label: 'Edit Help & Support' }];
export const BC_EDIT_FAQS_BUSINESS= [...BC_CMS_BUSINESS,{ path: route.ABS_STATIC_MANAGEMENT_BUSINESS, label: 'Edit FAQ' }];
export const BC_ADD_FAQS_BUSINESS= [...BC_CMS_BUSINESS,{ path: route.ABS_STATIC_MANAGEMENT_BUSINESS, label: 'Add FAQ' }];

/**
 * @HOTEL_MANAGEMENT_BREADCRUMB_ROUTE
 */
export const BC_HOTEL = [{ path: route.ABS_HOTEL_MANAGEMENT, label: 'Hotel Management' }];
export const BC_HOTEL_DETAIL = [...BC_HOTEL,{ path: route.ABS_HOTEL_MANAGEMENT, label: 'Hotel Detail' }];

/**
 * @MENU_MANAGEMENT_BREADCRUMB_ROUTE
 */
export const BC_MENU = [{ path: route.ABS_MENU_MANAGEMENT, label: 'Menu Management' }];
export const BC_MENU_ADD = [...BC_MENU, { path: route.ABS_MENU_MANAGEMENT, label: 'Add New Menu' }];
export const BC_MENU_EDIT = [...BC_MENU, { path: route.ABS_MENU_MANAGEMENT, label: 'Edit Menu' }];

/**
 * @EVENT_MANAGEMENT_BREADCRUMB_ROUTE
 */
export const BC_EVENT = [{ path: route.ABS_EVENT_MANAGEMENT, label: 'Event Management' }];
export const BC_EVENT_ADD = [...BC_EVENT, { path: route.ABS_EVENT_MANAGEMENT, label: 'Add New Event' }];
export const BC_EVENT_VIEW = [...BC_EVENT, { path: route.ABS_EVENT_MANAGEMENT, label: 'View Event' }];

/**
 * @NOTIFICATION_MODULE_BREADCRUMB_ROUTE
 */
export const BC_NOTIFICATION = [{ path: route.ABS_NOTIFICATION, label: 'Notification Management' }];
export const BC_NOTIFICATION_ADD = [...BC_NOTIFICATION,{ path: route.ABS_NOTIFICATION, label: 'Add Notification'},];
export const BC_NOTIFICATION_EDIT = [...BC_NOTIFICATION,{ path: route.ABS_NOTIFICATION, label: 'Edit Notification' },];
export const BC_NOTIFICATION_DETAILS = [...BC_NOTIFICATION,{ path: route.ABS_NOTIFICATION, label: 'Notification Details' },];

