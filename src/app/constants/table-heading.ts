import { HOTEL_BRANDS, HOTEL_CITIES, HOTEL_RATINGS, STATUS_OPTIONS } from "./constant";
import { EVENT_MANAGEMENT_VIEW_EVENT, HOTEL_MANAGEMENT_HOTEL_DETAIL } from "./routes";

/**
 * @HOTEL_LISTING_HEADING
 */
export const HOTEL_LISTING_HEADING = [
  {
    heading: "Hotel ID",
    key: "hotelCode",
    align: "center",
    type: 'link',
    isToolTip: false,
    link: HOTEL_MANAGEMENT_HOTEL_DETAIL.fullUrl,
    sort:true,
    sortKey: "hotelCode",
    sortBy: 1
  },
  {
    heading: "Hotel Name",
    firstKey: "hotelNameEn",
    secondKey: "hotelNameAr",
    type: 'sharedWith',
    align: "center",
    sort:true,
    sortKey: "hotelName",
    sortBy: null
  },
  {
    heading: "Brand Name",
    firstKey: "brandNameEn",
    secondKey: "brandNameAr",
    type: 'sharedWith',
    align: "center",
  },
  {
    heading: "City Name",
    firstKey: "cityNameEn",
    secondKey: "cityNameAr",
    type: 'sharedWith',
    align: "center",
  },
  {
    heading: "Star Rating",
    key: "affiliationInfoRate",
    iconSrc: 'assets/images/icons/star.svg',
    align: "center",
    type:'textWithIcon'
  },
  {
    heading: "Rooms",
    key: "roomCount",
    align: "center",
  },
  {
    heading: "Status",
    key: "status",
    align: "center",
    type: "formatStatus"
  },
  {
    heading: "Actions",
    key: "status",
    action: [2, 5],
    align: "center",
    type: "action",
    link: HOTEL_MANAGEMENT_HOTEL_DETAIL.fullUrl,
  },
];
/**
 * HOTEL_FILTER_DROPDOWNS
 */
export const HOTEL_FILTER_DROPDOWNS= [
  {
    heading: "City",
    selectedOption: "",
    placeholderText: 'Select',
    options: HOTEL_CITIES
  },
  {
    heading: "Star Rating",
    selectedOption: "",
    placeholderText: 'Select',
    isIcon: true,
    options: HOTEL_RATINGS
  },
  {
    heading: "Brand Name",
    selectedOption: "",
    placeholderText: 'Select',
    options: HOTEL_BRANDS
  },
  {
    heading: "Status",
    selectedOption: "",
    placeholderText: 'Select',
    options: STATUS_OPTIONS
  },
];
/**
 * @USER_LISTING_CUSTOMERS_HEADING
 */
export const USER_LISTING_CUSTOMERS_HEADING = [
  {
    heading: 'Serial No.', 
    key: 's_no'
  },
  {
    heading: 'Name',
    key: 'name',
    align: 'center',
    sort: true,
    sortBy: null,
  },
  {
    heading: 'Email',
    key: 'email',
    align: 'center',
  },
  {
    heading: 'Account Type',
    key: 'userType',
    align: 'center',
    sort: true,
    sortBy: null,
    type: 'formatUserType',
  },
  {
    heading: 'Registered On',
    key: 'created',
    align: 'center',
    sort: true,
    sortBy: 0,
    type: 'formatShortDateTime',
  },
  {
    heading: 'Status',
    key: 'status',
    type: 'formatStatus',
    align: 'center',
  },
  { heading: 'Action', type: 'route', action: [2, 4, 5] },
];

/**
 * @USER_LISTING_COMPANIES_HEADING
 */
export const USER_LISTING_COMPANIES_HEADING = [
  {
    heading: 'Serial No.', 
    key: 's_no'
  },
  {
    heading: 'Business Name',
    key: 'name',
    align: 'center',
    sort: true,
    sortBy: null,
  },
  {
    heading: 'Business Type',
    key: 'email',
    align: 'center',
  },
  {
    heading: 'Name of Contact Person',
    key: 'fullName',
    align: 'center',
  },
  {
    heading: 'Email',
    key: 'email',
    align: 'center',
  },
  {
    heading: 'Registered On',
    key: 'created',
    align: 'center',
    sort: true,
    sortBy: 0,
    type: 'formatShortDateTime',
  },
  {
    heading: 'Status',
    key: 'status',
    type: 'formatStatus',
    align: 'center',
  },
  { heading: 'Action', type: 'route', action: [2, 4, 5] },
];

/**
 * @HOTEL_MENU_LISTING_HEADING
 */
export const HOTEL_MENU_LISTING_HEADING = [
  {
    heading: "Hotel ID",
    key: "hotelCode",
    align: "center",
    sort:true,
    sortKey: "hotelCode",
    sortBy: null
  },
  {
    heading: "Hotel Name",
    firstKey: "hotelNameEn",
    secondKey: "hotelNameAr",
    type: 'sharedWith',
    align: "center",
    sort:true,
    sortKey: "hotelName",
    sortBy: null
  },
  {
    heading: "Menu Added On",
    key: "created",
    align: "center",
    type: "formatDateTime",
    sortKey: "createdAt",
    sort: true,
    sortBy:0 
  },
  {
    heading: "Status",
    key: "status",
    align: "center",
    type: "formatStatus"
  },
  {
    heading: "Actions",
    key: "status",
    action: [1,3,2],
    align: "center",
    type: "action",
  },
];

/**
 * @EVENT_LISTING_HEADING
 */
export const EVENT_LISTING_HEADING = [
  {
    heading: "Hotel ID",
    key: "hotelCode",
    align: "center",
    sort:true,
    sortKey: "hotelCode",
    sortBy: null
  },
  {
    heading: "Hotel Name",
    firstKey: "hotelNameEn",
    secondKey: "hotelNameAr",
    type: 'sharedWith',
    align: "center",
    sort:true,
    sortKey: "hotelName",
    sortBy: null
  },
  {
    heading: "Event Name",
    firstKey: "eventNameEn",
    secondKey: "eventNameAr",
    type: 'sharedWith',
    align: "center",
    sort:true,
    sortKey: "eventName",
    sortBy: null
  },
  {
    heading: "Start Date & Time",
    key: "startDateAndTime",
    align: "center",
    type: "formatDateWithTime",
    sortKey: "startDateAndTime",
    sort: true,
    sortBy: null
  },
  {
    heading: "End Date & Time",
    key: "endDateAndTime",
    align: "center",
    type: "formatDateWithTime",
    sortKey: "endDateAndTime",
    sort: true,
    sortBy: null
  },
  {
    heading: "Status",
    key: "eventStatus",
    align: "center",
    type: "formatStatus"
  },
  {
    heading: "Actions",
    key: "status",
    action: [5,3],
    align: "center",
    type: "action",
    link: EVENT_MANAGEMENT_VIEW_EVENT.fullUrl,
  },
];

/**
 * @NOTIFICATION_LISTING_HEADING
 */
export const NOTIFICATION_LISTING_HEADING = [
  {
    heading: "Title",
    key:'title',
    align: "center",
    type:'name',
  },
  {
    heading: "Description",
    key:'description',
    type:'description',
    align: "center",
    isToolTip: true
  },
  {
    heading: "Type",
    key: "platform",
    align: "center",
    type: "formatStatus"
  },
  {
    heading: "Sent On",
    key: "created",
    align: "center",
    type: "formatDateTime",
    sort: true,
    sortBy: 0
  },
];
/**
 * @EVENT_FILTER_DROPDOWNS_OPTIONS
 */
export const EVENT_FILTER_DROPDOWNS_OPTIONS = [
  {
    id: 1,
    label: 'Upcoming',
    value: 'UPCOMING'
  },
  {
    id: 2,
    label: 'On-going',
    value: 'ONGOING'
  },
  {
    id: 3,
    label: 'Ended',
    value: 'ENDED'
  }
];
/**
 * @EVENT_FILTER_DROPDOWNS
 */
export const EVENT_FILTER_DROPDOWNS= [
  {
    heading: "Status",
    selectedOption: "",
    placeholderText: 'Select',
    options: EVENT_FILTER_DROPDOWNS_OPTIONS
  },
];

/**
 * @NOTIFICATION_FILTER_DROPDOWNS_OPTIONS
 */
export const NOTIFICATION_FILTER_DROPDOWNS_OPTIONS = [
  {
    id: 1,
    label: 'All',
    value: 'all'
  },
  {
    id: 2,
    label: 'Android',
    value: 'android'
  },
  {
    id: 3,
    label: 'iOS',
    value: 'ios'
  }
];

/**
 * @NOTIFICATION_FILTER_DROPDOWNS
 */
export const NOTIFICATION_FILTER_DROPDOWNS= [
  {
    heading: "Type",
    selectedOption: "",
    placeholderText: 'Select',
    options: NOTIFICATION_FILTER_DROPDOWNS_OPTIONS
  },
];

/**
 * @HELP_AND_SUPPORT_LISTING_HEADING
 */
export const HELP_AND_SUPPORT_LISTING_HEADING = [
  {
    heading: "Issue Reported By",
    firstKey: "fullName",
    secondKey: "email",
    align: "center",
    type: 'sharedWith',
  },
  {
    heading: "Title",
    key: "title",
    type: 'description'
  },
  {
    heading: "Issue",
    key:'description',
    align: "center",
    type: 'description'
  },
  {
    heading: "Sent On",
    key: "created",
    align: "center",
    type: "formatDateTime",
    sortKey: "createdAt",
    sort: true,
    sortBy:0 
  },
  {
    heading: "Actions",
    action: [6],
    align: "center",
    type: "action",
  },
];