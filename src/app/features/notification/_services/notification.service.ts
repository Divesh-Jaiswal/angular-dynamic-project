import { Injectable } from '@angular/core';
import { HttpService } from '../../../services/http/http.service';
import { NOTIFICATION } from 'src/app/constants/api-end-point';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor(private readonly _http: HttpService) { }

  getNotificationListing(param) {
    return this._http.get(NOTIFICATION, param);
  }

  addNotification(params) {
    return this._http.post(NOTIFICATION, params);
  }
}