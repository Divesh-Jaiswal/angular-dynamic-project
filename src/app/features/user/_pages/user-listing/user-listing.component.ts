import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbService } from 'src/app/components/breadcrumb/breadcrumb.service';
import { MatTableRenderComponent } from 'src/app/components/mat-table-render';
import { Pagination } from 'src/app/constants/pagination';
import { Subscription, firstValueFrom } from 'rxjs';
import { TableService } from 'src/app/components/mat-table-render/table.service';
import { CommonService } from 'src/app/services/common/common.service';
import { dateToMs} from 'src/app/constants/helper';
import {
  STATUS_MESSAGE,
  TABLE_SEACRCH_PLACEHOLDER,
} from 'src/app/constants/messages';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatExpansionModule } from '@angular/material/expansion';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { ToastService } from 'src/app/components/toast-notification/toast.service';
import { MatRadioModule } from '@angular/material/radio';
import { UserService } from '../../service/user.service';
import { BC_USERS } from 'src/app/constants/breadcrumb-routes';
import { API_STATUS } from 'src/app/constants/number';
import { ApiResponse } from 'src/app/constants/interface';
import { USER_TYPES } from 'src/app/constants/constant';
import { USER_LISTING_COMPANIES_HEADING, USER_LISTING_CUSTOMERS_HEADING } from 'src/app/constants/table-heading';
import { Router } from '@angular/router';
import { COMPANY_MANAGEMENT_DETAILS, USER_MANAGEMENT_DETAILS } from 'src/app/constants/routes';
@Component({
  selector: 'app-user-management-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableRenderComponent,
    MatCheckboxModule,
    MatExpansionModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatRadioModule
  ],
  templateUrl: './user-listing.component.html',
  styleUrls: ['./user-listing.component.scss'],
})
export class UserListingComponent
  extends Pagination
  implements OnInit, OnDestroy
{
  fromDate;
  toDate;
  searchkey = '';
  statusKey = '';
  accountTypeKey = '';
  ftype: number = 1;
  reset: boolean = false;
  sortType = 0;
  Sortby: string = 'created';
  applySorting: boolean = false;
  filterForm!: FormGroup;
  filterRedDot: boolean = false;
  downloadUrl: string = '';
  checkFormValue: boolean = false;
  dateValidation = {
    maxTodate: new Date(),
    maxFromDate: new Date(),
    minToDate: new Date(1900, 0, 1),
    minFromDate: new Date(1900, 0, 1),
  };
  heading: any;
  @ViewChild(MatTableRenderComponent)
  tableRef!: MatTableRenderComponent;
  subscriptions: Subscription[] = [];
  placeholderText =  TABLE_SEACRCH_PLACEHOLDER.USER_MANAGEMENT_CUSTOMERS_SEACRCH;
  actionButtons = [];
  language;
  public userTypes = USER_TYPES;
  constructor(
    public _userService: UserService,
    private _table: TableService,
    private _common: CommonService,
    private _fb: FormBuilder,
    private _router: Router,
    private readonly _toastService: ToastService,
    private readonly _commonService: CommonService,
    private readonly _breadcrumbService: BreadcrumbService,
  ) {
    super();
  }
  ngOnInit(): void {
    this.setTableInfo();
    this._breadcrumbService.setBreadcrumb(BC_USERS);
    this.getListing();
    this.createForm();
    
  }
  dateInput(event) {
    event.preventDefault();
  }

  createForm() {
    this.filterForm = this._fb.group({
      status: [''],
      accountType: [''],
      unblocked: [''],
      fromDate: [''],
      toDate: [''],
    });
  }
  get f() {
    return this.filterForm.controls;
  }
  subscribeToFilterFormChanges(value?) {
    this.filterForm.patchValue(value)
    this.checkFormValue = Boolean( Object.values(this.filterForm.value).some((value) => value !== false && value !== ''));
  }

  unavailableDates(calendarDate: Date): boolean {
    return calendarDate <= new Date();
  }

  removeOnlyAddBtn() {
    this.permissionClass = this._common.getClassToRemoveAddBtn();
  }

  removeActionObj() {
    this.heading.splice(this.heading.length - 1, 1);
  }
  paginationWithSearch(ev: any, id: number) {
    switch (id) {
      case 0:
        this.resetPages();
        this.search = ev;
        if (this.tableRef.paginator) {
          this.tableRef.paginator.firstPage();
        }
        break;
      default:
        this.pageOptionsOnChange = ev;
        break;
    }
    this.getListing();
  }

  resetPage() {
    this.pageNo = 1;
    this.nextHit = 0;
  }
  changeStatus(status: any) {
    switch (status.id) {
      case 4:
        this.updateStatus(status);
        break;
      case 5:
        this.deleteUser(status);
        break;
    }
  }
  async deleteUser(status) {
    const data = {
      userId: status.data._id,
    };
    try {
      const responseData: ApiResponse<any> = this._userService.userTableType === USER_TYPES.CUSTOMERS ? await firstValueFrom(this._userService.deleteUser(data)) : await firstValueFrom(this._userService.deleteBusiness(data));
      if(responseData.statusCode === API_STATUS.SUCCESS) {
        this.getListing();
        this._toastService.success(responseData.message);
      }
    } catch(error) {
      this._toastService.error(error.message);
    }
  }

  async updateStatus(status) {
    const data = {
      userId: status.data._id,
      type: status.data.status === this.API_EVENT.inactive ? 1 : 2,
    };
    try {
      const responseData: ApiResponse<any> = this._userService.userTableType === USER_TYPES.CUSTOMERS ? await firstValueFrom(this._userService.updateUserStatus(data)) : await firstValueFrom(this._userService.updateBusinessStatus(data));
      if (responseData.statusCode === API_STATUS.SUCCESS) {
        this._toastService.success(responseData.message);
        this.getListing();
      }
    } catch(error) {
      this._toastService.error(error.message);
    }
  }

  async fetchData(params: any, isExport: boolean = false) {
    delete params['sortBy'];
    delete params['sortOrder'];
    if (this.searchkey) params['searchKey'] = this.searchkey;
    if (this.statusKey) params['status'] = this.statusKey;
    if (this.accountTypeKey) params['accountType'] = this.accountTypeKey;
    if (this.applySorting) params['sortBy'] = this.sortType;
    if (this.Sortby) params['sortCriteria'] = this.Sortby;
    if (this.reset) {
      delete params['searchKey'];
      delete params['accountType'];
      delete params['status'];
      delete params['startFromDate'];
      delete params['startToDate'];
      delete params['renewalFromDate'];
      delete params['renewalToDate'];
    }
    try {
      const responseData: ApiResponse<any> = this._userService.userTableType === USER_TYPES.CUSTOMERS ? await firstValueFrom(this._userService.getUserList(params)) : await firstValueFrom(this._userService.getBusinessList(params));
      if(responseData.statusCode === API_STATUS.SUCCESS) {
        this.reset = false;
        if (isExport && responseData && responseData.data && responseData.data.url) {
          this.downloadUrl = responseData.data.url;
          this.triggerDownload();
        } else {
          this._table.tableRender({list:responseData.data, ...responseData });
        }
      }
    } catch(error) {
      this._table.tableRender({ list: [] });
      this._toastService.error(error.message);
      this.checkFormValue = false;
    }
  }

  getListing() {
    const params = { ...this.validPageOptions };
    this.setDateParams(params, 'start');
    this.setDateParams(params, 'renewal');
    this.fetchData(params);
  }

  export() {
    const params = { ...this.validPageOptions, isExport: true };
    this.setDateParams(params, 'start');
    this.setDateParams(params, 'renewal');
    this.fetchData(params, true);
  }

  // New helper function to set date parameters
  private setDateParams(params: any, prefix: string) {
    const fromDateKey = `${prefix}FromDate`;
    const toDateKey = `${prefix}ToDate`;

    if (this[fromDateKey] || this[toDateKey]) {
      params[fromDateKey] = this[fromDateKey];
      params[toDateKey] = this[toDateKey];
    }
  }

  triggerDownload() {
    if (this.downloadUrl) {
      const downloadLink = document.createElement('a');
      downloadLink.href = this.downloadUrl;
      downloadLink.download = 'UserListing.csv';
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  }
  sortByListing(event: any) {
    let header = this.heading.find(head => head.key === event);
    this.sortOptions = event;
    this.sortType = header.sortBy === 1 ? 0 : 1;
    header.sortBy = this.sortType;
    this.Sortby = event;
    this.applySorting = true;
    this.getListing();
  }
  checkFilterFormKeys() {
    if (this.filterOptions['status']) {
      this.filterRedDot = true;
      this.checkFormValue = true;

      return;
    }
    if (this.filterOptions['accountType']) {
      this.filterRedDot = true;
      this.checkFormValue = true;

      return;
    }
    if (this.filterOptions['status'] && this.filterOptions['unblocked']) {
      this.filterRedDot = true;
      this.checkFormValue = true;


      return;
    }
    if (this.filterOptions['fromDate'] || this.filterOptions['toDate']) {
      this.filterRedDot = true;
      this.checkFormValue = true;


      return;
    }

    this.filterRedDot = false;
    this.checkFormValue = false;

  }
  filterApply(event: any) {
    if (!this.filterForm.dirty) {
      this.filterRedDot = false;
      this.checkFormValue = false;
      return;
    }
    if (event.apply) {
      this.filterRedDot = true;
      const formVal = this.filterForm.value;
      this.filterOptions = this.changeDateFormat(this.filterForm.value);
      if (!this.filterOptions['status']?.length) {
        delete this.filterOptions['status'];
      }
      this.checkFilterFormKeys();
    } else {
      this.filterOptions = {};
      this.filterForm.reset();
      this.filterRedDot = false;
      this.checkFormValue = false;


      this.dateValidation = {
        maxTodate: new Date(new Date().setFullYear(new Date().getFullYear())),
        maxFromDate: new Date(new Date().setFullYear(new Date().getFullYear())),
        minToDate: new Date(1900, 0, 1),
        minFromDate: new Date(1900, 0, 1),
      };
    }
    this.resetPages();
    if (this.tableRef.paginator) {
      this.tableRef.paginator.firstPage();
    }
    this.getListing();
  }
  changeDateFormat(obj: any) {
    if (obj.fromDate) {
      obj.fromDate = dateToMs(obj.fromDate);
    }
    if (obj.toDate) {
      obj.toDate = dateToMs(obj.toDate, true);
    }
    return obj;
  }

  resetList() {
    this.fromDate = '';
    this.toDate = '';
    this.statusKey = '';
    this.accountTypeKey = '';
    this.searchkey = '';
    this.reset = true;
    this.getListing();
  }
  userTableChanged(type: string) {
    if (this._userService.userTableType !== type) {
      this._userService.userTableType = type;
      this.filterOptions = {};
      this.search = '';
      this.filterForm.reset();
      this.filterRedDot = false;
      this.checkFormValue = false;
      this.dateValidation = {
        maxTodate: new Date(new Date().setFullYear(new Date().getFullYear())),
        maxFromDate: new Date(new Date().setFullYear(new Date().getFullYear())),
        minToDate: new Date(1900, 0, 1),
        minFromDate: new Date(1900, 0, 1),
      };
      this.resetPages();
      if (this.tableRef.paginator) {
        this.tableRef.paginator.firstPage();
      }
      this.setTableInfo();
      this.resetList();
    }
  }

  setTableInfo() {
    this.sortType = 0;
    this.Sortby = 'created';
    if (this._userService.userTableType === USER_TYPES.CUSTOMERS) {
      this.heading = USER_LISTING_CUSTOMERS_HEADING;
      this.placeholderText = TABLE_SEACRCH_PLACEHOLDER.USER_MANAGEMENT_CUSTOMERS_SEACRCH;
    } else {
      this.heading = USER_LISTING_COMPANIES_HEADING;
      this.placeholderText = TABLE_SEACRCH_PLACEHOLDER.USER_MANAGEMENT_BUSINESS_SEACRCH;
    }
    this.heading.map((head) => {
      if (head.key !== this.Sortby && head.sort) {
        head.sortBy = null;
      } else {
        head.sortBy = 0;
      }
    });
  }

  onView(evnet: any) {
    this._userService.userTableType === USER_TYPES.CUSTOMERS ? 
    this._router.navigate([USER_MANAGEMENT_DETAILS.fullUrl, this._commonService.encryption(evnet.element._id)]) :
    this._router.navigate([COMPANY_MANAGEMENT_DETAILS.fullUrl, this._commonService.encryption(evnet.element._id)]);
  }

  ngOnDestroy(): void {
    if (this.subscriptions.length > 0) {
      this._common.unsubscribe(this.subscriptions);
    }
  }
}
