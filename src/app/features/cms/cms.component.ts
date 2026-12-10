import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';
import { ScrollTabsComponent } from '../../components/scroll-tabs/scroll-tabs.component';
import { CMS_TAB_LINKS_BUSINESS, CMS_TAB_LINKS_CUSTOMERS, CMS_TYPES } from '../../constants/constant';
import { CmsService } from './service/cms.service';

const MODULES = [
  RouterOutlet,
  ScrollTabsComponent
]

@Component({
  selector: 'app-cms',
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: './cms.component.html',
  styleUrls: ['./cms.component.scss']
})
export class CmsComponent {
  tabs: Array<any> = CMS_TAB_LINKS_CUSTOMERS;
  constructor(private _activatedRoute: Router,
    private readonly _cmsService: CmsService) {
      if (this._activatedRoute.url.includes('customer')) {
        this.tabs = CMS_TAB_LINKS_CUSTOMERS;
        this._cmsService.cmsType = CMS_TYPES.CUSTOMERS;
      } else {
        this.tabs = CMS_TAB_LINKS_BUSINESS;
        this._cmsService.cmsType = CMS_TYPES.BUSINESS;
      }
  }
}
