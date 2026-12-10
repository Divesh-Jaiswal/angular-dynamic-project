import { Injectable } from '@angular/core';
import { INVALID_ID_ERROR } from '../../constants/messages';
import { Router } from '@angular/router';
import { infoKey, forgotScreen } from '../../constants/storage-keys';
import { BehaviorSubject, Subscription } from 'rxjs';
import { Location } from '@angular/common';
import { ToastService } from 'src/app/components/toast-notification/toast.service';
import { LANGUAGES_VALUE } from 'src/app/constants/constant';
import { MEDIA_UPLOAD } from 'src/app/constants/api-end-point';
import { HttpService } from '../http/http.service';
import { API_STATUS } from 'src/app/constants/number';
import { ApiResponse } from 'src/app/constants/interface';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CommonService {
  forForgotInfo = {} || null;
  isActiveClass = false;
  selecetdLanguage: string = LANGUAGES_VALUE.DANISH;
  languageChange = new BehaviorSubject(this.selecetdLanguage);

  constructor(
    private _loc: Location,
    private _router: Router,
    private _toast: ToastService,
    private readonly _httpService: HttpService,
    private readonly _toastService: ToastService
  ) {}

  locationBack() {
    this._loc.back();
  }

  scrollTop() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  }

  addActiveClass() {
    setTimeout(() => {
      this.isActiveClass = true;
    }, 0);
  }

  removeActiveClass() {
    this.isActiveClass = false;
  }

  isValidId(ID: string, isNavigate = true) {
    if (/^[a-f\d]{24}$/i.test(ID)) {
      return true;
    } else {
      this._toast.error(INVALID_ID_ERROR);
      if (isNavigate) {
        this.navigate(['404']);
      }
      return false;
    }
  }

  setOtpRelatedInfo(obj: any, screen: any) {
    switch (screen) {
      case atob(forgotScreen):
        this.setScreenInfo(forgotScreen);
        break;

      default:
        break;
    }
    localStorage.setItem(infoKey, btoa(JSON.stringify(obj)));
  }

  setScreenInfo(screenNameValue: string) {
    localStorage.setItem(screenNameValue, screenNameValue);
  }

  addClassOnBody(className: string) {
    document.body.classList.add(className);
  }

  removeClassOnBody(className: string) {
    document.body.classList.remove(className);
  }

  scrollViewById(elementId: string) {
    var myElement: any = document.getElementById(elementId);
    myElement.scrollIntoView();
  }

  getClassToRemoveAddBtn() {
    return 'removeAddButton';
  }

  redirectToAnotherTab(url: string) {
    const anchor = document.createElement('a');
    anchor.setAttribute('href', url);
    anchor.setAttribute('target', '_blank');
    anchor.click();
  }

  navigate(route: any, query = {}, isMergeQuery = false) {
    this._router.navigate(route, {
      queryParams: query,
      queryParamsHandling: isMergeQuery ? 'merge' : '',
    });
  }

  uploadMedia(body: any) {
    let formData: FormData = new FormData();
    formData.append('file', body);
    formData.append('type', 'ADMIN');
    return this._httpService.post(MEDIA_UPLOAD, formData, true);
  }

  uploadMediaFiles(selectedFile: any) {
    return new Promise((resolve, reject) => {
      this.uploadMedia(selectedFile).toPromise().then((response: ApiResponse | any) => {
          if (response.statusCode === API_STATUS.SUCCESS){
            resolve(environment.s3.IMAGE_PREFIX+ response.data.image);
          }
        },
        (error: any) => {
          this._toastService.error(error.message);
          reject(error);
        }
      );
    });
  }
  encryption(value: any): any {
    if ((value || '') === '' || value === undefined || value === null)
      return null;
    try {
      return btoa(value);
    } catch (err) {
      return null;
    }
  }

  decryption(value: any): any {
    if ((value || '') === '' || value === undefined || value === null)
      return null;
    try {
      return atob(value);
    } catch (err) {
      return null;
    }
  }
  /**
   * @UNSUBSCRIPTION Unsubscribe all subscriptions to avoid memory leak
   */
  unsubscribe(subscriptions: Subscription[]) {
    subscriptions.forEach((subscription) => subscription.unsubscribe());
  }
}
