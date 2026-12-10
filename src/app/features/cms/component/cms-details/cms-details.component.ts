import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { CmsEditorComponent } from '../cms-editor/cms-editor.component';
import { DataLoaderComponent } from '../../../../components/data-loader/data-loader.component';
import { SafePipe } from '../../../../pipes/safe/safe.pipe';
import { Subscription } from 'rxjs';
import { CommonService } from '../../../../services/common/common.service';
import { CmsService } from '../../service/cms.service';
import { CMS_TYPES, CONTENT_TYPES, LANGUAGES_VALUE } from '../../../../constants/constant';
import { ApiResponse, IStaticContent } from '../../../../constants/interface';
import { STRING_CONST } from '../../../../constants/string';
import { BreadcrumbService } from '../../../../components/breadcrumb/breadcrumb.service';
import { BC_CMS_BUSINESS, BC_CMS_CUSTOMER } from 'src/app/constants/breadcrumb-routes';
import { ButtonComponent } from 'src/app/components/button/button.component';
import { CUSTOM_BUTTON_CONST } from 'src/app/constants/actionbutton-constant';

const MODULES = [
  MatIconModule,
  MatTooltipModule,
  CmsEditorComponent,
  DataLoaderComponent,
  SafePipe,
  ButtonComponent
];

@Component({
  selector: 'app-cms-details',
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: './cms-details.component.html',
  styleUrls: ['./cms-details.component.scss']
})
export class CmsDetailsComponent {

  subscriptions: Subscription[] = [];
  contentData: IStaticContent;
  isApiCallInProgress = false;
  edit: boolean = false;
  keys = STRING_CONST;
  customButtonConst = CUSTOM_BUTTON_CONST;
  @Input() currentUrl: String;

  constructor(
    private _common: CommonService,
    private _cms: CmsService,
    private _bc: BreadcrumbService
  ) { }
  ngOnInit() {
    this._cms.cmsType === CMS_TYPES.CUSTOMERS ? this._bc.setBreadcrumb(BC_CMS_CUSTOMER) : this._bc.setBreadcrumb(BC_CMS_BUSINESS);
    this.getContent();
  }

  getContent() {
    if (this._cms.currentTab != CONTENT_TYPES.FAQS) {
      this.getContentByLanguage();
    }
  }

  getContentByLanguage() {
    this.subscriptions.push(
      this._common.languageChange.subscribe((res: string) => {
        if (res) {
          this.getContentData(res);
        }
      })
    )
  }

  getContentData(language: String) {
    this.isApiCallInProgress = true;
    let params = {
      contentType: this._cms.currentTab,
      type: this._cms.cmsType
    }
    this.subscriptions.push(
      this._cms.getCmsContents(params).subscribe({
        next: (res: ApiResponse<IStaticContent>) => {
          this.isApiCallInProgress = false;
          if (res && res.data) {
            this.contentData = res.data;
            this.contentData[this.keys.DESCRIPTION] = LANGUAGES_VALUE.DANISH === language ? res.data[this.keys.DESCRIPTION_DA] : res.data[this.keys.DESCRIPTION_EN];
          }
        },
        error: (error) => {
          this.isApiCallInProgress = false;
        }
      })
    );
  }

  optionChange() {
    this.getContent();
  }

  ShowDetails(event) {
    if (!event) {
      this.edit = !this.edit;
      this.getContent();
    }
  }
  onEdit() {
    this.edit = true;
    if (this.subscriptions.length > 0) {
      this._common.unsubscribe(this.subscriptions);
    }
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
