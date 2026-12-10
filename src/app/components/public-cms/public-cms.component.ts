import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BILLING_TERMS_CUSTOMER_PUBLIC, FAQS_CUSTOMER_PUBLIC, PRIVACY_POLICY_CUSTOMER_PUBLIC, TERMS_CONDITIONS_CUSTOMER_PUBLIC} from '../../constants/routes';
import { Subscription } from 'rxjs';
import { CmsService } from '../../features/cms/service/cms.service';
import { COMMON_KEYS, CONTENT_TYPES, LANGUAGES_VALUE, STATIC_CONTENT_CONST, THEME } from '../../constants/constant';
import { ApiResponse, IFaqs, IStaticContent } from '../../constants/interface';
import { SafePipe } from '../../pipes/safe/safe.pipe';
import { CommonModule } from '@angular/common';
import { MatExpansionModule } from '@angular/material/expansion';
import { STRING_CONST } from '../../constants/string';
import { DataLoaderComponent } from '../data-loader/data-loader.component';
import { CommonService } from '../../services/common/common.service';

const MODULES = [
  SafePipe,
  MatExpansionModule,
  DataLoaderComponent
]

@Component({
  selector: 'app-public-cms',
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: './public-cms.component.html',
  styleUrl: './public-cms.component.scss'
})
export class PublicCmsComponent {

  contentData: IStaticContent;
  subscriptions: Subscription[] = [];
  isFaq: boolean = false;
  faqList: Array<IFaqs> = [];
  isArabic: boolean = false;
  stringConst = STRING_CONST;
  cmsConst = STATIC_CONTENT_CONST;
  isDark = false;
  apiHit = false;

  constructor(private _actRoute: ActivatedRoute, private _cms: CmsService,
    private _common: CommonService) { }

  ngOnInit() {
    const pageFor = this._actRoute.snapshot.params[COMMON_KEYS.CMS_PAGE] || '';
    const language = this._actRoute.snapshot.params[COMMON_KEYS.LANGUAGE] || '';
    const choosentheme = this._actRoute.snapshot.params[COMMON_KEYS.THEME] || '';
    this.isDark = choosentheme === THEME.DARK ? true : false;
    this.isArabic = language === LANGUAGES_VALUE.DANISH;
    if (pageFor && language) {
      this.getStaticContentData(pageFor, language);
    }
  }


  getStaticContentData(pageFor: string, language: string) {
    switch (pageFor) {
      case PRIVACY_POLICY_CUSTOMER_PUBLIC.path: this.getContentByLanguage(CONTENT_TYPES.PRIVACY_POLICY, language); break;
      case TERMS_CONDITIONS_CUSTOMER_PUBLIC.path: this.getContentByLanguage(CONTENT_TYPES.TERMS_CONDITIONS, language); break;
      case BILLING_TERMS_CUSTOMER_PUBLIC.path: this.getContentByLanguage(CONTENT_TYPES.BILLING_TERMS, language); break;
      case FAQS_CUSTOMER_PUBLIC.path: this.getFaqByLanguage(language); break;
    }
  }

  getContentByLanguage(pageFor: string, language: string) {
    this.isFaq = false;
    this.apiHit = true;
    let params = {
      contentType: pageFor
    }
    this.subscriptions.push(
      this._cms.getCmsContents(params).subscribe({
        next: (res: ApiResponse<IStaticContent>) => {
          this.apiHit = false;
          if (res && res.data) {
            this.contentData = res.data;
            this.contentData[this.stringConst.DESCRIPTION] = LANGUAGES_VALUE.DANISH === language ? res.data[this.stringConst.DESCRIPTION_DA] : res.data[this.stringConst.DESCRIPTION_EN];
          }
        },
        error: (error) => { this.apiHit = false; }
      })
    );
  }

  getFaqByLanguage(language: string) {
    this.apiHit = true;
    if (Object.values(LANGUAGES_VALUE).includes(language)) {
      this.isFaq = true;
      let params = {
        language
      }
      this.subscriptions.push(
        this._cms.getfaqList(params).subscribe({
          next: (res: ApiResponse<Array<IFaqs | null>>) => {
            this.apiHit = false;
            if (res && res.data) {
              this.faqList = res.data || [];
            }
          },
          error: (err: ApiResponse) => this.apiHit = false
        })
      )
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
