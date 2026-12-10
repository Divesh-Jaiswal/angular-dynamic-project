import { FormControl } from "@angular/forms";

export enum STATUS {
  "BLOCKED",
  "UN_BLOCKED",
  "ACTIVE",
  "DELETED",
}

export interface Iroute {
  path: string;
  fullUrl: string;
}

export interface IbreadcrumbRoute {
  path: string;
  label: string;
}

/*------ Api Interface ------*/
export interface ApiResponse<T = {}> {
  data?: T;
  message: string;
  statusCode: number;
  type: string;
}

/*------ Listing Api Interface ------*/
export interface IListingResponse<T = {}> extends ApiResponse<T> {
  limit: number;
  nextHit: number;
  pageNo: number;
  total: number;
  totalPage: number;
}

/*------ Login Form Interface ------*/
export interface ILoginForm {
  email: FormControl<string | null>;
  password: FormControl<string | null>;
  deviceToken: FormControl<string | null>;
  deviceId: FormControl<string | null>;
}

/*------ Forgot Form Interface ------*/
export interface IForgotForm {
  email: FormControl<string | null>;
}

/*------ Admin Name Form Interface ------*/
export interface IAdminNameForm {
  name: FormControl<string | null>;
}

/*------ Add Hotel Form Interface ------*/
export interface IAddHotelForm {
  hotelId: FormControl<Array<string> | null>;
}

/*------ Hotel Amenity Form Interface ------*/
export interface IHotelAmenityForm {
  language: FormControl<string | null>,
  hotelId: FormControl<string | null>,
  amenityId: FormControl<string | null>,
  roomId: FormControl<string | null>,
  descriptiveText: FormControl<string | null>,
  type: FormControl<number | null>
}

/*------ Reset password Form Interface ------*/
export interface IResetForm {
  password: FormControl<string | null>;
  confirmPassword: FormControl<string | null>;
}

/*------ CMS Form Interface ------*/
export interface IEditorForm {
  description: FormControl<string | null>;
}

/*------ FAQs Form Interface ------*/
export interface IFaqForm {
  question: FormControl<string | null>;
  answer: FormControl<string | null>;
}

/*------ Menu Form Interface ------*/
export interface IMenuForm {
  menuId: FormControl<string | null>;
  hotelCode: FormControl<string | null>;
  urls: FormControl<Array<string> | null>;
}

/*------ Event Form Interface ------*/
export interface IEventForm {
  eventId: FormControl<string | null>;
  eventNameEn: FormControl<string | null>;
  eventNameAr: FormControl<string | null>;
  hotelCode: FormControl<string | null>;
  eventDescriptionEn: FormControl<string | null>;
  eventDescriptionAr: FormControl<string | null>;
  startDate: FormControl<string | null>;
  endDate: FormControl<string | null>;
  startTime: FormControl<string | null>;
  endTime: FormControl<string | null>;
}

/**
 * @NOTIFICATION_FORM_INTERFACE
 */
export interface INotificationForm {
  platform: FormControl<string | null>;
  titleEn: FormControl<string | null>;
  titleAr: FormControl<string | null>;
  descriptionEn: FormControl<string | null>;
  descriptionAr: FormControl<string | null>;
}

/*------ Hotel List Data Interface ------*/
export interface IHotelList {
  _id: string;
  hotelCode: string;
  createdAt: Date;
  affiliationInfoRate: string;
  status: STATUS;
  hotelNameEn: string;
  hotelNameAr: string;
  brandNameEn: string;
  brandNameAr: string;
  cityNameEn: string;
  cityNameAr: string;
  roomCount: Number;
}

/**
 * @HOTEL_DETAILS_INTERFACE
 */
export interface IHotelDetails extends ApiResponse<IHotelDetails> {
  _id: string;
  hotelCode: string;
  affiliationInfoRate: string;
  createdAt: string;
  multimediaDescriptions: [
    {
      imageFormat: {
        width: string;
        height: string;
        format: string;
        url: string;
      };
    }
  ];
  hotelInfo: IHotelInfo;
  facilityInfo: [IFacilityInfo];
  areaInfo: IAreaInfo;
  status: STATUS;
  contactInfos: IContactInfos;
}

export interface IHotelInfo {
  whenBuilt: string;
  hotelNameEn: string;
  hotelNameAr: string;
  descriptiveTextEn: string;
  descriptiveTextAr: string;
  renovation: string;
  position: {
    coordinates: [Number, Number];
  };
  servicesAr: [IAmenities];
  servicesEn: [IAmenities]
}

export interface IFacilityInfo {
  _id: string,
  roomTypeNameAr: string;
  roomTypeNameEn: string;
  descriptiveTextEn: string;
  descriptiveTextAr: string;
  maxChildOccupancy: Number;
  maxAdultOccupancy: Number;
  maxOccupancy: Number;
  typeRoom: {
    standardNumBeds: Number;
    size: Number;
    standardOccupancy: Number;
    roomTypeCode: string;
    name: string;
    amount: number
  };
  amenitiesEn: [IRoomAmenities],
  amenitiesAr: [IRoomAmenities]
  multimediaDescriptions: [
    {
      imageFormat: {
        width: string;
        height: string;
        format: string;
        url: string;
      };
    }
  ];
}

export interface IRoomAmenities {
  _id: string,
  roomAmenityCode: string,
  existsCode: string,
  codeDetail: string,
  descriptiveText: string
}

export interface IAreaInfo {
  refPoint: [
    {
      distance: Number;
      distanceUnitName: string;
      proximity: Number;
      refPointName: string;
      latitude: Number;
      longitude: Number;
    }
  ];
}

export interface IContactInfos {
  names: {
    givenName: string;
    surName: string;
    jobTitle: string;
  };
  email: {
    email: string;
    emailType: string;
  };
  addresses: {
    useType: Number;
    addressLineEn: string;
    addressLineAr: string;
    cityNameEn: string;
    cityNameAr: string;
    stateNameEn: string;
    stateNameAr: string;
    postalCode: string;
    countryCode: string;
  };
  phone: {
    phoneLocationType: string;
    phoneTechType: string;
    phoneUseType: string;
    countryAccessCode: string;
    areaCityCode: string;
    phoneNumber: string;
  };
}

export interface IAmenities {
  _id: string,
  descriptiveText: string;
}

/**
 * @USER_LISTING_INTERFACE
 */
export interface IUserList {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  countryCode?: string;
  mobileNo?: string;
  status: STATUS;
  lastLogin: Date;
  created: Number;
  createdAt: Date;
  guestId: Number;
}

/*------ Menu List Data Interface ------*/
export interface IMenuList {
  _id: string;
  created: Number;
  status: STATUS;
  hotelInfo: {
    hotelCode: string,
    hotelNameAr?: string
    hotelNameEn?: string
  }
}

/*------ Event List Data Interface ------*/
export interface IEventList {
  _id: string,
  hotelInfo: {
    hotelCode: string,
    hotelId: string,
    hotelNameAr: string,
    hotelNameEn: string
  },
  createdAt: string,
  eventInfo: [
    {
      eventNameEn: string,
      eventNameAr: string,
      eventDescriptionEn: string,
      eventDescriptionAr: string,
      startDateAndTime: number,
      endDateAndTime: number,
      eventStatus: string,
      status: STATUS,
      _id: string,
      created: string
    }
  ],
  updatedAt: string
}

/**
 * @HELP_AND_SUPPORT_LISTING_INTERFACE
 */
export interface IHelpSupportList {
  _id: string,
  userDetails: {
    _id: string,
    firstName: string,
    lastName: string,
    email: string
  },
  title: string,
    description: string,
    status: STATUS,
    created: Number
};


export interface IStaticContent {
  contentType: string;
  descriptionAr?: string;
  descriptionEn?: string;
  description: string;
  _id: string;
}

export interface IFaqs {
  created: number;
  questionEn?: string;
  answerEn?: string;
  questionAr?: string;
  answerAr?: string;
  _id: string;
}
