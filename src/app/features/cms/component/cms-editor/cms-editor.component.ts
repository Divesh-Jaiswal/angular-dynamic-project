import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { MatButtonModule } from "@angular/material/button";
import { FormBuilder, FormGroup, ReactiveFormsModule } from "@angular/forms";
import { SafePipe } from "../../../../pipes/safe/safe.pipe";
import { DataLoaderComponent } from "../../../../components/data-loader/data-loader.component";
import { QuillModule } from "ngx-quill";
import { Subscription, firstValueFrom } from "rxjs";
import { CommonService } from "../../../../services/common/common.service";
import { CmsService } from "../../service/cms.service";
import { ToastService } from "../../../../components/toast-notification/toast.service";
import { MatFormFieldModule } from "@angular/material/form-field";
import { ErrorMessagePipe } from "../../../../pipes/error-message/error-message.pipe";
import { EDITOR_COMMON_MESSAGES } from "../../../../constants/messages";
import { CONTENT_TYPES, LANGUAGES_VALUE } from "../../../../constants/constant";
import {
  ApiResponse,
  IEditorForm,
  IStaticContent,
} from "../../../../constants/interface";
import { STRING_CONST } from "../../../../constants/string";
import { BreadcrumbService } from "../../../../components/breadcrumb/breadcrumb.service";
import {
  BC_EDIT_BILLING_TERMS_CUSTOMER,
  BC_EDIT_FAQS_CUSTOMER,
  BC_EDIT_HELP_AND_SUPPORT_CUSTOMER,
  BC_EDIT_PRIVACY_POLICY_CUSTOMER,
  BC_EDIT_TERMS_CONDITION_CUSTOMER,
} from "src/app/constants/breadcrumb-routes";
import { API_STATUS } from "src/app/constants/number";

const MODULES = [
  MatButtonModule,
  QuillModule,
  ReactiveFormsModule,
  SafePipe,
  DataLoaderComponent,
  MatFormFieldModule,
  ErrorMessagePipe,
];

@Component({
  selector: "app-cms-editor",
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: "./cms-editor.component.html",
  styleUrls: ["./cms-editor.component.scss"],
})
export class CmsEditorComponent {
  cmsForm: FormGroup<IEditorForm>;
  contentData: IStaticContent;
  isApiCallInProgress = false;
  showBtn = true;
  subscriptions: Subscription[] = [];
  stringConst = STRING_CONST;

  @Input() editorData: any;
  @Output() edit: EventEmitter<any> = new EventEmitter();

  constructor(
    private _fb: FormBuilder,
    private _toast: ToastService,
    private _common: CommonService,
    private _cms: CmsService,
    private _bc: BreadcrumbService
  ) {}
  ngOnInit() {
    this.createForm();
    this.getContent();
    this.setBreadcrumb();
  }
  createForm() {
    this.cmsForm = this._fb.group({
      description: [""],
    });
  }
  get f() {
    return this.cmsForm.controls;
  }

  setBreadcrumb() {
    switch (this._cms.currentTab) {
      case CONTENT_TYPES.PRIVACY_POLICY:
        this._bc.setBreadcrumb(BC_EDIT_PRIVACY_POLICY_CUSTOMER);
        break;
      case CONTENT_TYPES.TERMS_CONDITIONS:
        this._bc.setBreadcrumb(BC_EDIT_TERMS_CONDITION_CUSTOMER);
        break;
      case CONTENT_TYPES.BILLING_TERMS:
        this._bc.setBreadcrumb(BC_EDIT_BILLING_TERMS_CUSTOMER);
        break;
      case CONTENT_TYPES.HELP_AND_SUPPORT:
        this._bc.setBreadcrumb(BC_EDIT_HELP_AND_SUPPORT_CUSTOMER);
        break;
      case CONTENT_TYPES.FAQS:
        this._bc.setBreadcrumb(BC_EDIT_FAQS_CUSTOMER);
        break;
    }
  }

  getContent() {
    this.subscriptions.push(
      this._common.languageChange.subscribe((res) => {
        if (res) {
          this.getContentByLanguage(res);
        }
      })
    );
  }

  getContentByLanguage(language: string) {
    this.isApiCallInProgress = true;
    let params = {
      contentType: this._cms.currentTab,
      type: this._cms.cmsType,
    };
    this.subscriptions.push(
      this._cms.getCmsContents(params).subscribe({
        next: (res: ApiResponse<IStaticContent>) => {
          this.isApiCallInProgress = false;
          if (res && res.data) {
            this.contentData = res.data;
            this.contentData[this.stringConst.DESCRIPTION] =
              LANGUAGES_VALUE.DANISH === language
                ? res.data[this.stringConst.DESCRIPTION_DA]
                : res.data[this.stringConst.DESCRIPTION_EN];
            this.f[this.stringConst.DESCRIPTION].patchValue(
              this.contentData[this.stringConst.DESCRIPTION] || ""
            );
          }
        },
        error: () => (this.isApiCallInProgress = false),
      })
    );
  }

  async updateContent() {
    if (this.f[this.stringConst.DESCRIPTION].value && this.cmsForm.valid) {
      let reqData = {
        contentId: this.contentData._id,
        [this.stringConst.DESCRIPTION_DA]:
          this.f[this.stringConst.DESCRIPTION].value,
      };
      if (this._common.selecetdLanguage != LANGUAGES_VALUE.DANISH) {
        delete reqData[this.stringConst.DESCRIPTION_DA];
        reqData[this.stringConst.DESCRIPTION_EN] =
          this.f[this.stringConst.DESCRIPTION].value;
      }
      try {
        const responseData: ApiResponse = await firstValueFrom(
          this._cms.updateCmsContent(reqData)
        );
        if (responseData.statusCode === API_STATUS.SUCCESS) {
          this._toast.success(responseData.message);
          this.navigateToContent();
        }
      } catch (error) {
        this._toast.error(error.message);
      }
    } else {
      if (this.cmsForm.valid) {
        this._toast.error(EDITOR_COMMON_MESSAGES.CONTENT_REQ);
      }
    }
  }

  onCancel() {
    if (this.subscriptions.length > 0) {
      this._common.unsubscribe(this.subscriptions);
    }
    this.navigateToContent();
  }

  navigateToContent() {
    this.edit.emit(false);
  }
  /**
   * @UNSUBSCRIPTION Unsubscribe all subscriptions to avoid memory leak
   */
  ngOnDestroy() {
    if (this.subscriptions.length > 0) {
      this._common.unsubscribe(this.subscriptions);
    }
  }
}
