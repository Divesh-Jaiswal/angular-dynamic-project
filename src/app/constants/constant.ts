import { BILLING_TERMS_BUSINESS, BILLING_TERMS_CUSTOMER, FAQS_BUSINESS, FAQS_CUSTOMER, HELP_AND_SUPPORT_BUSINESS, HELP_AND_SUPPORT_CUSTOMER, PRIVACY_POLICY_BUSINESS, PRIVACY_POLICY_CUSTOMER, TERMS_CONDITIONS_BUSINESS, TERMS_CONDITIONS_CUSTOMER } from "./routes";


export const CMS_TAB_LINKS_CUSTOMERS = [
  { path: PRIVACY_POLICY_CUSTOMER.path, label: "Privacy Policy" },
  { path: TERMS_CONDITIONS_CUSTOMER.path, label: "Terms and Conditions" },
  { path: BILLING_TERMS_CUSTOMER.path, label: "Billing Terms" },
  { path: HELP_AND_SUPPORT_CUSTOMER.path, label: "Help & Support" },
  { path: FAQS_CUSTOMER.path, label: "FAQ'S" },
];
export const CMS_TAB_LINKS_BUSINESS = [
  { path: PRIVACY_POLICY_BUSINESS.path, label: "Privacy Policy" },
  { path: TERMS_CONDITIONS_BUSINESS.path, label: "Terms and Conditions" },
  { path: BILLING_TERMS_BUSINESS.path, label: "Billing Terms" },
  { path: HELP_AND_SUPPORT_BUSINESS.path, label: "Help & Support" },
  { path: FAQS_BUSINESS.path, label: "FAQ'S" },
];
export const CONTENT_TYPES = {
  PRIVACY_POLICY: "PRIVACY_POLICY",
  TERMS_CONDITIONS: "TERMS_AND_CONDITIONS",
  BILLING_TERMS: "BILLING_TERMS",
  HELP_AND_SUPPORT: "CONTACT_US",
  FAQS: "FAQ",
};

export const LANGUAGES_VALUE = {
  DANISH: 'da',
  ENGLISH: 'en'
}

export const CMS_TYPES = {
  CUSTOMERS: 'CUSTOMERS',
  BUSINESS: 'COMPANIES'
}

export const LANGUAGES = [
  { name: 'English', value: LANGUAGES_VALUE.ENGLISH },
  { name: 'Danish', value: LANGUAGES_VALUE.DANISH },
]

export const THEME = {
  DARK:'dark',
  LIGHT : 'light'
}

export const ONBOARDING_KEYS = {
  ID:'id',
  TOKEN:'token',
  DEVICE_TOKEN:'deviceToken',
  DEVICE_ID:'deviceId',
  NEW_PASSWORD:'newPassword',
  ENCRYPTED_TOKEN:"token",
  STRING: 'string',
  USER_ID: 'userId'
}

export const STATIC_CONTENT_CONST = {
  DESCRIPTION_EN : 'descriptionEn',
  DESCRIPTION_AR : 'descriptionAr',
  QUESTION_AR:'questionAr',
  QUESTION_EN:'questionEn',
  ANSWER_AR:'answerAr',
  ANSWER_EN:'answerEn',
  CONTENT_TYPE:'contentType',
  CREATED : 'created',
  FAQS_ID:'faqId',
}

export const COMMON_KEYS = {
  LANGUAGE : 'language',
  CMS_PAGE:'cmsPage',
  THEME:'theme'
}

/**
 * HOTEL_RATINGS
 */
export const HOTEL_RATINGS = [
  {
    label: '1',
    value: '1',
    iconSrc: 'assets/images/icons/star.svg'
  },
  {
    label: '2',
    value: '2',
    iconSrc: 'assets/images/icons/star.svg'
  },
  {
    label: '3',
    value: '3',
    iconSrc: 'assets/images/icons/star.svg'
  },
  {
    label: '4',
    value: '4',
    iconSrc: 'assets/images/icons/star.svg'
  },
  {
    label: '5',
    value: '5',
    iconSrc: 'assets/images/icons/star.svg'
  }
];

/**
 * @HOTEL_BRANDS
 */
export const HOTEL_BRANDS = [
  {
    id: 1,
    label: 'Boudl',
    value: 'Boudl'
  },
  {
    id: 2,
    label: 'Aber',
    value: 'Aber'
  },
  {
    id: 3,
    label: 'Braira',
    value: 'Braira'
  },
  {
    id: 4,
    label: 'Narcissus',
    value: 'Narcissus'
  }
];
/**
 * @HOTEL_CITIES
 */
export const HOTEL_CITIES = [
  {
    id: 1,
    label: 'Riyadh',
    value: 'Riyadh'
  },
  {
    id: 2,
    label: 'Dammam',
    value: 'Dammam'
  },
  {
    id: 3,
    label: 'Wadi Al Dawasir',
    value: 'Wadi Al Dawasir'
  },
  {
    id: 4,
    label: 'Khamis Mushayt',
    value: 'Khamis Mushayt'
  },
  {
    id: 5,
    label: 'Al Khobar',
    value: 'Al Khobar'
  },
  {
    id: 6,
    label: 'Jeddah',
    value: 'Jeddah'
  },
  {
    id: 7,
    label: 'Abha',
    value: 'Abha'
  },
  {
    id: 8,
    label: 'Al-Qassim',
    value: 'Al-Qassim'
  },
  {
    id: 9,
    label: 'Al Jubail',
    value: 'Al Jubail'
  },
  {
    id: 10,
    label: 'Taif',
    value: 'Taif'
  },
  {
    id: 11,
    label: 'Kuwait',
    value: 'Kuwait City'
  },
  {
    id: 12,
    label: 'Hafar Al Batin',
    value: 'Hafar Al Batin'
  },
  {
    id: 13,
    label: 'Al Ahsa',
    value: 'Al Ahsa'
  },
  {
    id: 14,
    label: 'Jubail',
    value: 'Jubail'
  },
  {
    id: 15,
    label: 'Muhayil',
    value: 'Muhayil'
  },
  {
    id: 16,
    label: 'Fehihil',
    value: 'Fehihil'
  },
  {
    id: 17,
    label: 'Unayzah',
    value: 'Unayzah'
  },
  {
    id: 18,
    label: "Al Majma'ah",
    value: "Al Majma'ah"
  },
  {
    id: 19,
    label: 'Al Rass',
    value: 'Al Rass'
  },
  {
    id: 20,
    label: 'Buridah',
    value: 'BURIDAH'
  },
  {
    id: 21,
    label: 'Buraydah',
    value: 'Buraydah'
  },
  {
    id:22,
    label: "Khamis Mushait",
    value: "Khamis Mushait"
  }
];
/**
 * @STATUS_OPTIONS
 */
export const STATUS_OPTIONS = [
  {
    id: 1,
    label: 'Active',
    value: 'ACTIVE'
  },
  {
    id: 2,
    label: 'Blocked',
    value: 'BLOCKED'
  }
];

export const USER_TYPES = {
  CUSTOMERS:"Customers",
  COMPANIES:"Companies"
}

/**
 * @STATIC_BUSINESS_TYPES
 */
export const BUSINESS_TYPES = [
  {
    _id: "661e24656990659f1b032511",
    businessType: "Outdoor clothing",
  },
  {
    _id: "661e24656990659f1b032512",
    businessType: "Hunting equipment",
  },
  {
    _id: "661e24656990659f1b032513",
    businessType: "Hunting experiences",
  },
  {
    _id: "661e24656990659f1b032514",
    businessType: "Weapons and optics",
  },
  {
    _id: "661e24656990659f1b032515",
    businessType: "Properties and real estate",
  },
  {
    _id: "661e24656990659f1b032516",
    businessType: "Taxidermy and butchery",
  },
  {
    _id: "661e24656990659f1b032517",
    businessType: "Hunting dog services",
  },
  {
    _id: "661e24656990659f1b032518",
    businessType: "Vehicles and machines",
  },
  {
    _id: "661e24656990659f1b032519",
    businessType: "Hunting consortium",
  },
  {
    _id: "661e24656990659f1b03251a",
    businessType: "Animal feed",
  },
  {
    _id: "661e24656990659f1b03251b",
    businessType: "Hunting trips",
  },
  {
    _id: "661e24656990659f1b03251c",
    businessType: "Other",
  },
];

