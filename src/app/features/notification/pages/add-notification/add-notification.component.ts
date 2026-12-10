import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatButtonModule } from "@angular/material/button";
import { BreadcrumbService } from 'src/app/components/breadcrumb/breadcrumb.service';
import { BC_NOTIFICATION_ADD } from 'src/app/constants/breadcrumb-routes';
import { ToastService } from 'src/app/components/toast-notification/toast.service';
import { NotificationService } from '../../_services/notification.service';
import { CUSTOM_BUTTON_CONST } from 'src/app/constants/actionbutton-constant';
import { API_STATUS, NUMBER_CONST } from 'src/app/constants/number';
import { ApiResponse, INotificationForm } from 'src/app/constants/interface';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ButtonComponent } from 'src/app/components/button/button.component';
import { ErrorMessagePipe } from 'src/app/pipes/error-message/error-message.pipe';
import { DataLoaderComponent } from 'src/app/components/data-loader/data-loader.component';
import { MatIconModule } from '@angular/material/icon';
import { NoLeadingSpaceDirective } from 'src/app/directives/no-leading-space/no-leading-space.directive';
const MODULES = [
  MatButtonModule,
  MatInputModule,
  MatFormFieldModule,
  FormsModule,
  ButtonComponent,
  ReactiveFormsModule,
  ErrorMessagePipe,
  DataLoaderComponent,
  MatIconModule,
  MatSelectModule,
  NoLeadingSpaceDirective
];
@Component({
  selector: 'app-add-notification',
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: './add-notification.component.html',
  styleUrls: ['./add-notification.component.scss']
})
export class AddNotificationComponent {
  public customButtonConst = CUSTOM_BUTTON_CONST;
  public dataLoading: boolean = false;
  public actionInProgress: boolean = false;
  public eventId: string;
  public numberConst = NUMBER_CONST;
  public notificationForm: FormGroup<INotificationForm> = new FormGroup({
    platform: new FormControl('', [Validators.required]),
    titleEn: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]),
    titleAr: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]),
    descriptionEn: new FormControl('', [Validators.required, Validators.maxLength(1000)]),
    descriptionAr: new FormControl('', [Validators.required, Validators.maxLength(1000)]),
  });
  constructor(private readonly _breadcrumbService: BreadcrumbService,
    private readonly _location: Location,
    private readonly _notificationService: NotificationService,
    private readonly _toastService: ToastService
    ) {
    this._breadcrumbService.setBreadcrumb(BC_NOTIFICATION_ADD);
  }
  /****** Form controls ******/
  get frmCtrl(): any {
    return this.notificationForm.controls;
  }
  /****** Send Notification Api Call ******/
  async onSubmit() {
    this.actionInProgress = true;
    if (this.notificationForm.valid) {
      try {
        const requestBody = this.notificationForm.value;
        const responseData: ApiResponse = await firstValueFrom(this._notificationService.addNotification(requestBody));
        if (responseData.statusCode === API_STATUS.TWO_ZERO_ONE) {
          this._toastService.success(responseData.message);
          this.actionInProgress = false;
          this.backNavigation();
        } else if (responseData.statusCode === API_STATUS.FOUR_ZERO_ZERO) {
          this._toastService.error(responseData.message);
          this.actionInProgress = false;
        }
      } catch {
        this.actionInProgress = false;
      }
    }
  }
  /****** Back To Location ******/
  backNavigation() {
    this._location.back();
  }
}
