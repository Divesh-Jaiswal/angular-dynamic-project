import {
  ChangeDetectorRef,
  Component,
  DoCheck,
  EventEmitter,
  HostListener,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { ConfirmationModalComponent } from '../confirmation-modal/confirmation-modal.component';
import { TableService } from './table.service';
import { DataLoaderComponent } from '../data-loader/data-loader.component';
import { LazyImageComponent } from '../lazy-image/lazy-image.component';
import { ResultNotFoundComponent } from '../result-not-found/result-not-found.component';
import { SearchRenderComponent } from '../search-render/search-render.component';
import { FilterComponent } from './filter/filter.component';
import { Subscription } from 'rxjs';
import { MatIconModule } from '@angular/material/icon';
import { slideInDownAnimation } from './filter-animation';
import { MatTabsModule } from '@angular/material/tabs';
import { MatButtonModule } from '@angular/material/button';
import { ViewMoreComponent } from '../view-more/view-more.component';
import { EmptyValuePipe } from '../../pipes/empty-value/empty-value.pipe';
import { FormatStatusPipe } from '../../pipes/format-status/format-status.pipe';
import { Pagination } from '../../constants/pagination';
import { DATE_TYPES, LISTING_COMMON_MESSAGES } from '../../constants/messages';
import { CommonService } from '../../services/common/common.service';
import { StorageService } from 'src/app/services/storage/storage.service';
import { USER_TYPES } from 'src/app/constants/constant';
import { ButtonComponent } from '../button/button.component';
import { CUSTOM_BUTTON_CONST } from 'src/app/constants/actionbutton-constant';

const ELEMENT_DATA = [];
@Component({
  selector: 'mat-table-render',
  standalone: true,
  animations: [slideInDownAnimation],
  imports: [
    CommonModule,
    MatIconModule,
    SearchRenderComponent,
    RouterModule,
    MatSelectModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatDialogModule,
    MatTooltipModule,
    MatSortModule,
    ConfirmationModalComponent,
    ResultNotFoundComponent,
    FilterComponent,
    EmptyValuePipe,
    LazyImageComponent,
    MatButtonToggleModule,
    DataLoaderComponent,
    MatMenuModule,
    FormatStatusPipe,
    MatTabsModule,
    MatButtonModule,
    MatSelectModule,
    ViewMoreComponent,
    ButtonComponent
  ],
  templateUrl: './mat-table-render.component.html',
  styleUrls: ['./mat-table-render.component.scss'],
})
export class MatTableRenderComponent
  extends Pagination
  implements OnInit, OnDestroy, DoCheck
{
  isOpen = false;
  matHeaderRow: any = [];
  notData: boolean = false;
  length!: 0;
  pageSize!: 10;
  dataSource = new MatTableDataSource(ELEMENT_DATA);
  subscriptions: Subscription[] = [];
  dateType = DATE_TYPES;
  showLoader = false;
  isActive;
  showLink: boolean = true;
  getFilterValues: boolean = false;
  @Input() pageType;
  @Input() filterRedDot: boolean = false;
  @Input() exportButton: boolean = false;
  @Input() openFilter: boolean = false;
  @Input() cls!: string;
  @Input() hideFilter: boolean = false;
  @Input() hideSearch: boolean = true;
  @Input() addCustomClass: string = 'removeExportBtn';
  @Input() heading: any = [];
  @Input() notFound!: string;
  @Input() removeId: number = -1;
  @Input() placeholder: string = 'Search';
  @Input() listType: string = '';
  @Input() isPageForBulkOperation = false;
  @Input() dataFromPerent: boolean = false;
  @Input() noAddButton = true;
  @Input() componentName: string;
  @Input() ClinicianType: string = 'delivery';
  @Input() isTab = false;
  @Input() set getFilterValue(value) {
    this.getFilterValues = value;
  }
  @Input() hideStatus = true;
  @Input() addButtonText: string;
  @Input() hideAppointment = true;
  @Input() Export: boolean = true;
  @Input() isUserManagementList: boolean = true;
  @Input() selectedTableType: string;
  @Input() set tableData(value) {
    if (value) {
      this.setTableData(value);
    }
  }
  @Output() csvdata: EventEmitter<any> = new EventEmitter();
  @Output() page: EventEmitter<any> = new EventEmitter();
  @Output() find: EventEmitter<any> = new EventEmitter();
  @Output() edit_route: EventEmitter<any> = new EventEmitter();

  @Output() sort: EventEmitter<any> = new EventEmitter();
  @Output() add: EventEmitter<any> = new EventEmitter();
  @Output() status: EventEmitter<any> = new EventEmitter();
  @Output() filter: EventEmitter<any> = new EventEmitter();
  @Output() open: EventEmitter<any> =
    new EventEmitter(); /*--open close filter--*/
  @Output() export: EventEmitter<any> = new EventEmitter();
  @Output() detailInPopup: EventEmitter<any> = new EventEmitter();
  @Output() bulkOperation: EventEmitter<any> = new EventEmitter();
  @Output() tabEvent: EventEmitter<any> = new EventEmitter();
  @Output() userTableTypeChangeEvent: EventEmitter<any> = new EventEmitter();

  @ViewChild('paginator') paginator!: MatPaginator;
  statusOptions: string[] = ['Completed', 'Upcoming', 'Canceled'];
  appointmentOption: string[] = ['Tele-visit', 'In-person'];
  public userTypes = USER_TYPES;
  public customButtonConst = CUSTOM_BUTTON_CONST;
  constructor(
    private _table: TableService,
    private _dialog: MatDialog,
    public storage: StorageService,
    public common: CommonService,
    private _router: Router,
    private _cdr: ChangeDetectorRef
  ) {
    super();
  }

  ngOnInit() {
    this.showLoader = true;
    // if (!this.matHeaderRow?.length || this.matHeaderRow?.find((head) => head !== 'Serial No.')) {
    //   this.matHeaderRow.push('Serial No.');
    // }
    this.heading.forEach((item) => {
      this.matHeaderRow.push(item.heading);
    });
    // if (this.heading?.find((head) => head?.key !== 's_no')) {
    //   this.heading.push({ heading: 'Serial No.', key: 's_no' });

    // }
    if (!this.dataFromPerent) {
      this.TableDatObserve();
    }
    this.notFoundErrorHandler(respond.found);
  }
  @HostListener('document:wheel', ['$event'])
  onWheel(event: WheelEvent) {
    this.closeFilter();
  }
  isClickInsideFilter(event: MouseEvent): boolean {
    const filterElement = document.querySelector(
      '.filter-area-section'
    ) as HTMLElement;

    return filterElement && filterElement.contains(event.target as Node);
  }

  TableDatObserve() {
    this.subscriptions.push(
      this._table.tableObserve.subscribe(
        (response: any) => {
          this.setTableData(response);
        },
        () => {
          this.showLoader = false;
        }
      )
    );
  }

  setTableData(response) {
    this.showLoader = false;
    response?.list?.forEach((list, index) => {
      list['s_no'] = response.limit * (response.pageNo - 1) + (index + 1);
    });
    this.dataSource = new MatTableDataSource(response.list);
    this.length = response.total;
    this.pageSize = response.limit;
    if (response.list?.length == 0) {
      this.notData = true;
    } else {
      this.notData = false;
    }
  }

  /**
   * @param text common not found text handel
   */
  notFoundErrorHandler(text: string) {
    if (this.notFound) {
      const notFoundText = this.notFound.split(' ');
      if (
        notFoundText[notFoundText.length - 1].toLowerCase() == respond.added ||
        notFoundText[notFoundText.length - 1].toLowerCase() == respond.found
      ) {
        notFoundText[notFoundText.length - 1] = text;
        this.notFound = notFoundText.join(' ');
      }
    }
  }
  ngDoCheck(): void {
    this._cdr.detectChanges();
  }

  async onNaviagateDetailsPage(link, id) {
    this._router.navigate([link, id]);
    return;
  }

  onPageHandler(ev: any) {
    this.page.emit(ev);
  }

  underDevelopment() {
    //this.csvdata.emit(true);
    //this._toast.info("Under Development");
  }
  onSelectionChange(data) {
    this.csvdata.emit(data.value);
  }
  onGettingList(filter, componentName?) {
    if (componentName == 'Menu’s') {
      this.ClinicianType = filter;
    } else {
      this.isActive = filter;
    }
    this.filter.emit(filter);
    this.tabEvent.emit(filter);
  }

  //
  searchTable(search: string) {
    this.find.emit(search);
    if (search == '') {
      this.notFoundErrorHandler(respond.added);
    } else {
      this.notFoundErrorHandler(respond.found);
    }
  }
  closeFilter() {
    this.isOpen = false;
  }

  addListing(status: number, data?: any) {
    /*--0=add, +1=edit--*/
    this.add.emit({ id: status, data: data });
  }

  exportList() {
    this.export.emit(true);
  }
  handleViewMoreClick(event, heading) {
    let title;
    heading.map((element) => {
      if (element.type == 'viewMore') {
        title = element.heading;
      }
    });
    const dialog = this._dialog.open(ViewMoreComponent, {
      panelClass: 'account-popup',
      width: '480px',
      data: {
        title: title,
        message: event,
      },
    });
    dialog.afterClosed().subscribe((result) => {
      return;
    });
  }
  sortingData(event) {
    this.heading.map((head) => {
      if (head.key !== event && head.sort) {
        head.sortBy = null;
      }
    });
    this.sort.emit(event);
  }

  changeStatus(id: number, data: any, index: any, listType?) {
    const body = {
      id: id,
      index: index,
      data: data,
    };
    switch (id) {
      case 1:
        this.status.emit(body);
        break;
      case 8:
        this.confirmationDialog(id, body, listType); // form sending notification
        break;
      case 4:
        this.confirmationDialog(id, body, listType); // form sending notification
        break;
      case 7:
        this.confirmationDialog(id, body, listType); // form sending notification
        break;

      default:
        this.confirmationDialog(id, body, listType);
        break;
    }
  }

  tableFilter(isOpen: boolean) {
    event.stopPropagation();
    this.isOpen = isOpen;
    this.open.emit(this.isOpen);
  }

  confirmationDialog(id: number, body: any, listType?) {
    let msg = true;
    let message = `${LISTING_COMMON_MESSAGES.DELETE_MSG} this ${listType}?`;
    let title = `${LISTING_COMMON_MESSAGES.DELETE_TITLE} ${listType}`;
    let btn1 =  `${LISTING_COMMON_MESSAGES.DELETE_TITLE}`;

    body['action'] = this.API_EVENT.delete;
    if (id === 7) {
      msg = true;
      message = `${LISTING_COMMON_MESSAGES.RESEND_MSG} this ${listType}?`;
      title = `${LISTING_COMMON_MESSAGES.RESEND_TITLE} ${listType}`;
    }
    if (id == 4 || id == 6) {
      msg = false;
      message =
        listType && body.data.status == this.API_EVENT.inactive
          ? `${LISTING_COMMON_MESSAGES.ACTIVATE_MSG} this ${listType}?`
          : `${LISTING_COMMON_MESSAGES.INACTIVATE_MSG} this ${listType}?`;
      title =
        listType && body.data.status == this.API_EVENT.inactive
          ? `${LISTING_COMMON_MESSAGES.ACTIVATE_TITLE} ${listType}`
          : `${LISTING_COMMON_MESSAGES.INACTIVATE_TITLE} ${listType}`;
      btn1 =body.data.status == this.API_EVENT.inactive
      ? `${LISTING_COMMON_MESSAGES.ACTIVATE_TITLE}`
      : `${LISTING_COMMON_MESSAGES.INACTIVATE_TITLE}`;
      body['action'] = body.data.status == this.API_EVENT.inactive ? this.API_EVENT.inactive : this.API_EVENT.active
    }

    const dialog = this._dialog.open(ConfirmationModalComponent, {
      panelClass: 'account-popup',
      width: '480px',
      data: {
        title: title,
        message: message,
        note: msg,
        btn1: btn1,
        listType:
          body.action == this.API_EVENT.inactive ||
          body.action == this.API_EVENT.delete
            ? this.listType
            : '',
      },
    });
    dialog.afterClosed().subscribe((result) => {
      if (result) {
        this.status.emit(body);
      }
    });
  }

  applyFilter(event) {
    if (event.apply == null) {
      this.notFoundErrorHandler(respond.added);
      this.tableFilter(false);
    } else {
      if (event.apply) {
        this.notFoundErrorHandler(respond.found);
      } else {
        this.notFoundErrorHandler(respond.added);
      }
      this.tableFilter(false);
      this.filter.emit(event);
    }
  }
  onStatusChange(data) {}
  onTypeChange(data) {}
  checkPermission() {
    const profileData = this.storage.profileDetail;
    if (profileData.userType == 'ADMIN') {
      return true;
    }
    if (profileData.userType === 'SUB_ADMIN') {
      const userManagementPermission = profileData.permission.find(
        (permission) => {
          return permission.module === 'User Management';
        }
      );

      if (userManagementPermission) {
        this.showLink = true;
        // Perform additional actions if needed
      } else {
        this.showLink = false;
      }
    }
    return false;
  }

  onUserListChangeEvent(type: string) {
    this.userTableTypeChangeEvent.emit(type);
  }

  /**
   * @UNSUBSCRIPTION Unsubscribe all subscriptions to avoid memory leak
   */
  ngOnDestroy() {
    if (this.subscriptions.length > 0) {
      this.common.unsubscribe(this.subscriptions);
    }
  }
}

enum respond {
  added = 'added!',
  found = 'found!',
}
