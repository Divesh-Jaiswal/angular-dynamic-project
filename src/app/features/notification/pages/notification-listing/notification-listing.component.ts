import { Component } from "@angular/core";
import { MatTableRenderComponent } from "src/app/components/mat-table-render";
import { FilterComponent } from "src/app/components/mat-table-render/filter/filter.component";
import { BreadcrumbService } from "src/app/components/breadcrumb/breadcrumb.service";
import { BC_NOTIFICATION } from "src/app/constants/breadcrumb-routes";
import { Pagination } from "src/app/constants/pagination";
import { IListingResponse } from "src/app/constants/interface";
import { NOTIFICATION_FILTER_DROPDOWNS, NOTIFICATION_LISTING_HEADING } from "src/app/constants/table-heading";
import { CUSTOM_BUTTON_CONST, FILTER_ACTION_TYPES } from "src/app/constants/actionbutton-constant";
import { PLACEHOLDERS_CONST } from "src/app/constants/string";
import { NotificationService } from "../../_services/notification.service";
import { API_STATUS, NUMBER_CONST } from "src/app/constants/number";
import { firstValueFrom } from "rxjs";
import { MatPaginator } from "@angular/material/paginator";

@Component({
  selector: "app-notification-listing",
  standalone: true,
  imports: [MatTableRenderComponent, FilterComponent],
  templateUrl: "./notification-listing.component.html",
  styleUrls: ["./notification-listing.component.scss"],
})
export class NotificationListingComponent extends Pagination {
  public notificationList: IListingResponse<Array<any | null>>;
  public applyInProgress: boolean;
  public resetInProgress: boolean;
  public resetPaginator: boolean;
  public heading = NOTIFICATION_LISTING_HEADING;
  public customButtonConst = CUSTOM_BUTTON_CONST;
  public placeHolderConst = PLACEHOLDERS_CONST;
  public dropdownsArray = NOTIFICATION_FILTER_DROPDOWNS;
  selectedLanguage: string = 'en';
  constructor(
    private readonly _notificationService: NotificationService,
    private readonly _breadcrumbService: BreadcrumbService,
  ) {
    super();
    this._breadcrumbService.setBreadcrumb(BC_NOTIFICATION);
  }

  ngOnInit() {
    this.sortBy = NUMBER_CONST.ZERO;
    this.onResetFilter();
  }

  /*----- Notification listing api call ------*/
  getNotificationList = async (): Promise<void> => {
    let params = this.validPageOptions;
    params['language'] = this.selectedLanguage;
    try {
      const responseData: IListingResponse<Array<any | null>> | any =
        await firstValueFrom(this._notificationService.getNotificationListing(params));
      if (responseData.statusCode === API_STATUS.SUCCESS) {
        this.notificationList = responseData;
        this.applyInProgress = false;
        this.resetInProgress = false;
      }
    } catch {
      this.applyInProgress = false;
      this.resetInProgress = false;
    }
  };

  /*------ Pagination handling ------*/
  pagination = (ev: MatPaginator): void => {
    this.pageOptionsOnChange = ev;
    this.getNotificationList();
  };

  /*------ Filter actions ------*/
  onFilterAction = (event): void => {
    switch (event.actionType) {
      case FILTER_ACTION_TYPES.applyBtn:
        this.applyInProgress = true;
        this.onApplyFilter(event.searchText, event.range);
        break;
      case FILTER_ACTION_TYPES.resetBtn:
        this.resetInProgress = true;
        this.onResetFilter();
        break;
    }
  };

  /*------ Notification apply filter and search action ------*/
  onApplyFilter = (serachText: string, range: any): void => {
    this.resetTable();
    this.search = serachText;
    this.filterOptions = {
      platform: this.dropdownsArray[0].selectedOption,
    };
    if(range) {
      this.filterOptions = {
        ...this.filterOptions,
        ...range,
      }
    }
    this.getNotificationList();
  };

  /*------ Notification reset filter and search action ------*/
  onResetFilter = (): void => {
    this.resetTable();
    this.search = "";
    this.filterOptions = {};
    this.getNotificationList();
  };

  /*------ Sort notification list ------*/
  sortListData = (key: string): void => {
    let header = this.heading.find((head) => head.key === key);
    this.sortBy = header.sortBy ? NUMBER_CONST.ZERO : NUMBER_CONST.ONE;
    header.sortBy = this.sortBy;
    this.resetTable();
    this.getNotificationList();
  };

  /*------ Reset paginator and table ------*/
  resetTable = (): void => {
    this.resetPaginator = !this.resetPaginator;
    this.resetPages();
  };

  onLanguageChange(selectedLanguage: string){
    if (this.selectedLanguage !== selectedLanguage) {
      this.selectedLanguage = selectedLanguage;
      this.getNotificationList();
    }
  }
}
