import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ActivatedRoute, Router } from '@angular/router';
import { ButtonComponent } from 'src/app/components/button/button.component';
import { DATE_TYPES, USER_STATUS } from 'src/app/constants/messages';
import { CommonService } from 'src/app/services/common/common.service';
import { UserService } from '../../service/user.service';
import { ToastService } from 'src/app/components/toast-notification/toast.service';
import { BUSINESS_TYPES, ONBOARDING_KEYS } from 'src/app/constants/constant';
import { ApiResponse } from 'src/app/constants/interface';
import { firstValueFrom } from 'rxjs';
import { API_STATUS } from 'src/app/constants/number';
import { CommonModule } from '@angular/common';
import { DataLoaderComponent } from 'src/app/components/data-loader/data-loader.component';
import { BC_BUSINESS_DETAILS } from 'src/app/constants/breadcrumb-routes';
import { BreadcrumbService } from 'src/app/components/breadcrumb/breadcrumb.service';
import { FormatStatusPipe } from 'src/app/pipes/format-status/format-status.pipe';
import { EmptyValuePipe } from 'src/app/pipes/empty-value/empty-value.pipe';

const MODULES = [
  ButtonComponent, 
  MatInputModule, 
  MatFormFieldModule,
  MatIconModule, 
  DataLoaderComponent, 
  FormatStatusPipe,
  EmptyValuePipe
]
@Component({
  selector: 'app-business-details',
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: './business-details.component.html',
  styleUrl: './business-details.component.scss'
})
export class BusinessDetailsComponent {
  private userId: string;
  public businessDetails: any;
  public dateType = DATE_TYPES;
  public userStatus = USER_STATUS;
  businessType: string;
  constructor(
    private _router: Router,
    private _actRoute: ActivatedRoute,
    private readonly _commonService: CommonService,
    private readonly _userService: UserService,
    private readonly _toasterService: ToastService,
    private readonly _breadcrumbService: BreadcrumbService){
    if (this._actRoute.snapshot.params[ONBOARDING_KEYS.USER_ID]) {
      this._breadcrumbService.setBreadcrumb(BC_BUSINESS_DETAILS);
      this.userId = this._commonService.decryption(this._actRoute.snapshot.params[ONBOARDING_KEYS.USER_ID]);
      this.getBusinessDetails();
    } else {
      this._router.navigate(['404']);
    }
  }

  async getBusinessDetails() {
    try {
      const responseData: ApiResponse<any> = await firstValueFrom(this._userService.getBusinessDetail({userId: this.userId}));
      if (responseData.statusCode === API_STATUS.SUCCESS) {
        this.businessDetails = responseData.data.data;
        this.businessType = BUSINESS_TYPES.find(bt => bt._id === this.businessDetails.businessType).businessType
      }
    }catch(error){
      this._toasterService.error(error.message);
    }
  }

  async updateStatus() {
    const data = {
      userId: this.businessDetails._id,
      type: this.businessDetails.status === USER_STATUS.INACTIVE ? 1 : 2,
    };
    try {
      const responseData: ApiResponse<any> =  await firstValueFrom(this._userService.updateBusinessStatus(data));
      if (responseData.statusCode === API_STATUS.SUCCESS) {
        this._toasterService.success(responseData.message);
        this.getBusinessDetails();
      }
    } catch(error) {
      this._toasterService.error(error.message);
    }
  }
}

