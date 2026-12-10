import { Component } from "@angular/core";
import { ButtonComponent } from "../../../../components/button/button.component";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { ActivatedRoute, Router } from "@angular/router";
import { ONBOARDING_KEYS } from "src/app/constants/constant";
import { CommonService } from "src/app/services/common/common.service";
import { UserService } from "../../service/user.service";
import { firstValueFrom } from "rxjs";
import { API_STATUS } from "src/app/constants/number";
import { ApiResponse } from "src/app/constants/interface";
import { ToastService } from "src/app/components/toast-notification/toast.service";
import { DataLoaderComponent } from "src/app/components/data-loader/data-loader.component";
import { CommonModule } from "@angular/common";
import { DATE_TYPES, USER_STATUS } from "src/app/constants/messages";
import { BC_USERS_DETAILS } from "src/app/constants/breadcrumb-routes";
import { BreadcrumbService } from "src/app/components/breadcrumb/breadcrumb.service";
import { FormatStatusPipe } from "src/app/pipes/format-status/format-status.pipe";
import { FormatHuntingAreaPipe } from "src/app/pipes/huntaing-area/format-hunting-area.pipe";
import { EmptyValuePipe } from "src/app/pipes/empty-value/empty-value.pipe";

const MODULES = [
  ButtonComponent,
  MatInputModule,
  MatFormFieldModule,
  MatIconModule,
  DataLoaderComponent,
  FormatStatusPipe,
  FormatHuntingAreaPipe,
  EmptyValuePipe
]
@Component({
  selector: "app-user-details",
  standalone: true,
  imports: [CommonModule,...MODULES],
  templateUrl: "./user-details.component.html",
  styleUrl: "./user-details.component.scss",
})
export class UserDetailsComponent {
  private userId: string;
  public userDetails: any;
  public dateType = DATE_TYPES;
  public userStatus = USER_STATUS;
  constructor(
    private _router: Router,
    private _actRoute: ActivatedRoute,
    private readonly _commonService: CommonService,
    private readonly _userService: UserService,
    private readonly _toasterService: ToastService,
    private readonly _breadcrumbService: BreadcrumbService){
    if (this._actRoute.snapshot.params[ONBOARDING_KEYS.USER_ID]) {
      this._breadcrumbService.setBreadcrumb(BC_USERS_DETAILS);
      this.userId = this._commonService.decryption(this._actRoute.snapshot.params[ONBOARDING_KEYS.USER_ID]);
      this.getUserDetails();
    } else {
      this._router.navigate(['404']);
    }
  }

  async getUserDetails() {
    try {
      const responseData: ApiResponse<any> = await firstValueFrom(this._userService.getUserDetail({userId: this.userId}));
      if (responseData.statusCode === API_STATUS.SUCCESS) {
        this.userDetails = responseData.data.data;
      }
    }catch(error){
      this._toasterService.error(error.message);
    }
  }

  async updateStatus() {
    const data = {
      userId: this.userDetails._id,
      type: this.userDetails.status === USER_STATUS.INACTIVE ? 1 : 2,
    };
    try {
      const responseData: ApiResponse<any> =  await firstValueFrom(this._userService.updateUserStatus(data));
      if (responseData.statusCode === API_STATUS.SUCCESS) {
        this._toasterService.success(responseData.message);
        this.getUserDetails();
      }
    } catch(error) {
      this._toasterService.error(error.message);
    }
  }
}
