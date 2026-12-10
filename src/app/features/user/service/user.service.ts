import { Injectable } from '@angular/core';
import { COMPANY_API, COMPANY_DETAILS_API, USERS_API, USER_DETAIL_API } from 'src/app/constants/api-end-point';
import { USER_TYPES } from 'src/app/constants/constant';
import { HttpService } from 'src/app/services/http/http.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  public userTableType = USER_TYPES.CUSTOMERS;
  constructor(private _http: HttpService) {}
  getUserList(body) {
    return this._http.get(USERS_API, body);
  }
  getUserDetail(param) {
    return this._http.get(USER_DETAIL_API, param);
  }
  updateUserStatus(param) {
    return this._http.patch(USERS_API, param);
  }
  deleteUser(param) {
    return this._http.delete(USERS_API, '', param);
  }

  getBusinessList(body) {
    return this._http.get(COMPANY_API, body);
  }

  getBusinessDetail(param) {
    return this._http.get(COMPANY_DETAILS_API, param);
  }

  updateBusinessStatus(param) {
    return this._http.patch(COMPANY_API, param);
  }

  deleteBusiness(param) {
    return this._http.delete(COMPANY_API, '', param);
  }
}
