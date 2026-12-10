import { Iroute } from './interface';

/**
 * @ABS === ACCOUNT
 */
export const ACCOUNT: Iroute = {
  path: 'account',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const LOGIN: Iroute = {
  path: 'login',
  get fullUrl(): string {
    return `${ACCOUNT.fullUrl}/${this.path}`;
  },
};
export const FORGOT_PASSWORD: Iroute = {
  path: 'forgot-password',
  get fullUrl(): string {
    return `${ACCOUNT.fullUrl}/${this.path}`;
  },
};
export const RESET_PASSWORD: Iroute = {
  path: 'reset-password',
  get fullUrl(): string {
    return `${ACCOUNT.fullUrl}/${this.path}`;
  },
};
export const CHANGE_PASSWORD: Iroute = {
  path: 'change-password',
  get fullUrl(): string {
    return `${ACCOUNT.fullUrl}/${this.path}`;
  },
};
export const ADD: Iroute = {
  path: 'add',
  get fullUrl(): string {
    return `${ACCOUNT.fullUrl}/${this.path}`;
  },
};
export const EDIT: Iroute = {
  path: 'edit',
  get fullUrl(): string {
    return `${ACCOUNT.fullUrl}/${this.path}`;
  },
};
export const DETAILS: Iroute = {
  path: 'detail',
  get fullUrl(): string {
    return `${ACCOUNT.fullUrl}/${this.path}`;
  },
};
/**
 * @ABS === LAYOUT
 */
export const LAYOUT: Iroute = {
  path: 'layout',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

/**
 * @ABS === DASHBOARD
 */
export const DASHBOARD: Iroute = {
  path: 'dashboard',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};
export const USER_MANAGEMENT: Iroute = {
  path: 'user-management',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const USER_MANAGEMENT_DETAILS: Iroute = {
  path: 'user-details',
  get fullUrl(): string {
    return `${USER_MANAGEMENT.fullUrl}/${this.path}`;
  },
};

export const COMPANY_MANAGEMENT_DETAILS: Iroute = {
  path: 'company-details',
  get fullUrl(): string {
    return `${USER_MANAGEMENT.fullUrl}/${this.path}`;
  },
};

/**
 * @ABS === NOTIFICATION
 */
export const NOTIFICATION: Iroute = {
  path: 'notification',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const ADD_NOTIFICATION: Iroute = {
  path: 'add-notification',
  get fullUrl(): string {
    return `${NOTIFICATION.fullUrl}/${this.path}`;
  },
};

/**
 * @ABS === HOTEl MANAGEMNT
 */
export const HOTEL_MANAGEMENT: Iroute = {
  path: 'hotel-management',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const HOTEL_MANAGEMENT_HOTEL_DETAIL: Iroute = {
  path: 'detail',
  get fullUrl(): string {
    return `${HOTEL_MANAGEMENT.fullUrl}/${this.path}`;
  },
};


/**
 * @ABS === MENU MANAGEMENT
 */
export const MENU_MANAGEMENT: Iroute = {
  path: 'menu-management',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const MENU_MANAGEMENT_ADD_MENU: Iroute = {
  path: 'add-menu',
  get fullUrl(): string {
    return `${MENU_MANAGEMENT.fullUrl}/${this.path}`;
  },
};

export const MENU_MANAGEMENT_EDIT_MENU: Iroute = {
  path: 'edit-menu',
  get fullUrl(): string {
    return `${MENU_MANAGEMENT.fullUrl}/${this.path}`;
  },
};

/**
 * @ABS === EVENT MANAGEMENT
 */
export const EVENT_MANAGEMENT: Iroute = {
  path: 'event-management',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const EVENT_MANAGEMENT_ADD_EVENT: Iroute = {
  path: 'add-event',
  get fullUrl(): string {
    return `${EVENT_MANAGEMENT.fullUrl}/${this.path}`;
  },
};
export const EVENT_MANAGEMENT_VIEW_EVENT: Iroute = {
  path: 'view-event',
  get fullUrl(): string {
    return `${EVENT_MANAGEMENT.fullUrl}/${this.path}`;
  },
};


/**
 * @ABS === STATIC_CONTENT_CUSTOMER
 */
export const STATIC_CONTENT_CUSTOMER: Iroute = {
  path: 'cms-management-customer',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const STATIC_CONTENT_CUSTOMER_PUBLIC: Iroute = {
  path: 'cms-management-customer-public',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const PRIVACY_POLICY_CUSTOMER: Iroute = {
  path: 'privacy-policy',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER.fullUrl}/${this.path}`;
  },
};

export const PRIVACY_POLICY_CUSTOMER_PUBLIC: Iroute = {
  path: 'privacy-policy',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER_PUBLIC.fullUrl}/${this.path}`;
  },
};

export const TERMS_CONDITIONS_CUSTOMER: Iroute = {
  path: 'terms-condition',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER.fullUrl}/${this.path}`;
  },
};
export const TERMS_CONDITIONS_CUSTOMER_PUBLIC: Iroute = {
  path: 'terms-condition',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER_PUBLIC.fullUrl}/${this.path}`;
  },
};
export const BILLING_TERMS_CUSTOMER: Iroute = {
  path: 'billing-terms',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER.fullUrl}/${this.path}`;
  },
};
export const BILLING_TERMS_CUSTOMER_PUBLIC: Iroute = {
  path: 'billing-terms',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER_PUBLIC.fullUrl}/${this.path}`;
  },
};

export const HELP_AND_SUPPORT_CUSTOMER: Iroute = {
  path: 'help-and-support',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const FAQS_CUSTOMER: Iroute = {
  path: 'faqs',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER.fullUrl}/${this.path}`;
  },
};

export const FAQS_CUSTOMER_PUBLIC: Iroute = {
  path: 'faqs',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER_PUBLIC.fullUrl}/${this.path}`;
  },
};

export const ADD_CUSTOMER_FAQ: Iroute = {
  path: 'add',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER.fullUrl}/${this.path}`;
  },
};

export const EDIT_CUSTOMER_FAQ: Iroute = {
  path: 'edit',
  get fullUrl(): string {
    return `${STATIC_CONTENT_CUSTOMER.fullUrl}/${this.path}`;
  },
};



/**
 * @ABS === STATIC_CONTENT_BUSINESS
 */
export const STATIC_CONTENT_BUSINESS: Iroute = {
  path: 'cms-management-business',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};


export const STATIC_CONTENT_BUSINESS_PUBLIC: Iroute = {
  path: 'cms-management-business-public',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const PRIVACY_POLICY_BUSINESS: Iroute = {
  path: 'privacy-policy',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS.fullUrl}/${this.path}`;
  },
};

export const PRIVACY_POLICY_BUSINESS_PUBLIC: Iroute = {
  path: 'privacy-policy',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS_PUBLIC.fullUrl}/${this.path}`;
  },
};

export const TERMS_CONDITIONS_BUSINESS: Iroute = {
  path: 'terms-condition',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS.fullUrl}/${this.path}`;
  },
};
export const TERMS_CONDITIONS_BUSINESS_PUBLIC: Iroute = {
  path: 'terms-condition',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS_PUBLIC.fullUrl}/${this.path}`;
  },
};
export const BILLING_TERMS_BUSINESS: Iroute = {
  path: 'billing-terms',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS.fullUrl}/${this.path}`;
  },
};
export const BILLING_TERMS_BUSINESS_PUBLIC: Iroute = {
  path: 'billing-terms',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS_PUBLIC.fullUrl}/${this.path}`;
  },
};

export const HELP_AND_SUPPORT_BUSINESS: Iroute = {
  path: 'help-and-support',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};

export const FAQS_BUSINESS: Iroute = {
  path: 'faqs',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS.fullUrl}/${this.path}`;
  },
};

export const FAQS_BUSINESS_PUBLIC: Iroute = {
  path: 'faqs',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS_PUBLIC.fullUrl}/${this.path}`;
  },
};

export const ADD_BUSINESS_FAQ: Iroute = {
  path: 'add',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS.fullUrl}/${this.path}`;
  },
};

export const EDIT_BUSINESS_FAQ: Iroute = {
  path: 'edit',
  get fullUrl(): string {
    return `${STATIC_CONTENT_BUSINESS.fullUrl}/${this.path}`;
  },
};


/**
 * @ABS === PROFILE
 */
export const PROFILE: Iroute = {
  path: 'profile',
  get fullUrl(): string {
    return `/${this.path}`;
  },
};
export const PROFILE_EDIT: Iroute = {
  path: 'edit',
  get fullUrl(): string {
    return `${PROFILE.fullUrl}/${this.path}`;
  },
};

export const PROFILE_DETAILS: Iroute = {
  path: 'detail',
  get fullUrl(): string {
    return `${PROFILE.fullUrl}/${this.path}`;
  },
};