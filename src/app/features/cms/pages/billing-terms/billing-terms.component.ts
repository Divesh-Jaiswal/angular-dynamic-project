import { Component } from '@angular/core';
import { CmsService } from '../../service/cms.service';
import { CONTENT_TYPES } from 'src/app/constants/constant';
import { CmsDetailsComponent } from '../../component/cms-details/cms-details.component';

@Component({
  selector: 'app-billing-terms',
  standalone: true,
  imports: [CmsDetailsComponent],
  templateUrl: './billing-terms.component.html',
  styleUrl: './billing-terms.component.scss'
})
export class BillingTermsComponent {
  constructor(private readonly _cmsService:CmsService){}
  
  ngOnInit(){
    this._cmsService.currentTab = CONTENT_TYPES.BILLING_TERMS;
  }
}
