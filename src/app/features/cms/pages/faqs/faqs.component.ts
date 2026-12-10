import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { EmptyValuePipe } from '../../../../pipes/empty-value/empty-value.pipe';
import { DataLoaderComponent } from '../../../../components/data-loader/data-loader.component';
import { DATE_TYPES, LISTING_COMMON_MESSAGES } from '../../../../constants/messages';
import { CmsService } from '../../service/cms.service';
import { MatDialog } from '@angular/material/dialog';
import { ToastService } from '../../../../components/toast-notification/toast.service';
import { ConfirmationModalComponent } from '../../../../components/confirmation-modal/confirmation-modal.component';
import { AddEditFaqsComponent } from './add-edit-faqs/add-edit-faqs.component';
import { Pagination } from '../../../../constants/pagination';
import { ApiResponse, IFaqs } from '../../../../constants/interface';
import { LANGUAGES_VALUE, STATIC_CONTENT_CONST } from '../../../../constants/constant';
import { Subscription } from 'rxjs';
import { CommonService } from '../../../../services/common/common.service';
import { STRING_CONST } from '../../../../constants/string';
import { BreadcrumbService } from '../../../../components/breadcrumb/breadcrumb.service';
import { BC_CMS_CUSTOMER } from '../../../../constants/breadcrumb-routes';
import { ButtonComponent } from 'src/app/components/button/button.component';

const MODULES = [
  MatIconModule,
  MatTooltipModule,
  MatButtonModule,
  EmptyValuePipe,
  DataLoaderComponent,
  ButtonComponent
]

@Component({
  selector: 'app-faqs',
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: './faqs.component.html',
  styleUrls: ['./faqs.component.scss']
})
export class FaqsComponent extends Pagination {

  faqList: Array<IFaqs> = [];
  dateType = DATE_TYPES;
  isApiCallInProgress: boolean = false;
  languageValue = LANGUAGES_VALUE;
  subscriptions: Subscription[] = [];
  faqConst = STATIC_CONTENT_CONST;
  stringConst = STRING_CONST;

  constructor(
    private cms: CmsService,
    private _dialog: MatDialog,
    private _toast: ToastService,
    public _common: CommonService,
    private _bc:BreadcrumbService
  ) {
    super();
  }
  ngOnInit() {
    this.getFaqListing();
    this._bc.setBreadcrumb(BC_CMS_CUSTOMER);
  }

  getFaqListing() {
    this.subscriptions.push(
      this._common.languageChange.subscribe((res: string) => {
        if (res) {
          this.getFaqListByLanguauge(res);
        }
      }
      )
    )
  }

  getFaqListByLanguauge(language) {
    this.isApiCallInProgress = true;
    let params = {
      language,
    }
    this.cms.getfaqList(params).subscribe({
      next: (res: ApiResponse<Array<IFaqs | null>>) => {
        this.isApiCallInProgress = false;
        if (res && res.data) {
          this.faqList = res.data || [];
        }
      },
      error: (err) => this.isApiCallInProgress = false
    });
  }
  AddEditFaq(status?) {
    let faqData = status;
    if (faqData) {
      if (this._common.selecetdLanguage === LANGUAGES_VALUE.DANISH) {
        faqData[this.stringConst.QUESTION] = status[STATIC_CONTENT_CONST.QUESTION_AR];
        faqData[this.stringConst.ANSWER] = status[STATIC_CONTENT_CONST.ANSWER_AR];
      }
      else {
        faqData[this.stringConst.QUESTION] = status[STATIC_CONTENT_CONST.QUESTION_EN];
        faqData[this.stringConst.ANSWER] = status[STATIC_CONTENT_CONST.ANSWER_EN];
      }
    }
    const dialog = this._dialog.open(AddEditFaqsComponent, {
      panelClass: "account-popup",
      data: faqData,
    });
    dialog.afterClosed().subscribe((res: boolean) => {
      if (res) {
        this.unsubscribe();
        this.getFaqListing();
      }
    });

    // switch (status) {
    //   case 0:
    //     this._router.navigate([ADD_FAQ.fullUrl]);
    //     break;
    //   default:
    //     this._router.navigate([EDIT_FAQ.fullUrl,status._id]);
    // }
  }
  confirmationDialog(element) {
    const dialog = this._dialog.open(ConfirmationModalComponent, {
      panelClass: "account-popup",
      width: "480px",
      data: {
        title: `${LISTING_COMMON_MESSAGES.DELETE_TITLE} FAQ`,
        message: `${LISTING_COMMON_MESSAGES.DELETE_MSG} this FAQ?`,
      },
    });
    dialog.afterClosed().subscribe((result: boolean) => {
      if (result) {
        this.onDeleteAction(element);
      }
    });
  }
  onDeleteAction(ele) {
    this.cms.deleteFaq({ [STATIC_CONTENT_CONST.FAQS_ID]: ele[this.stringConst.ID] }).subscribe((res: ApiResponse) => {
      this._toast.success(res.message);
      this.unsubscribe();
      this.getFaqListing();
    });
  }

  unsubscribe() {
    if (this.subscriptions.length > 0) {
      this._common.unsubscribe(this.subscriptions);
    }
  }

  /**
  * @UNSUBSCRIPTION Unsubscribe all subscriptions to avoid memory leak
  */
  ngOnDestroy() {
    this.unsubscribe();
  }

}
