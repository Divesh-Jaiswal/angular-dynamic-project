import { Pipe, PipeTransform } from '@angular/core';
import { Pagination } from '../../constants/pagination';

@Pipe({
  name: 'formatStatus',
  standalone: true,
})
export class FormatStatusPipe extends Pagination implements PipeTransform {
  transform(value: any, extraArgument?: string): any {
    switch (value) {
      case this.API_EVENT.block:
        return 'Blocked';
      case this.API_EVENT.inactive:
        return 'Inactive';
      case this.API_EVENT.active:
        return 'Active';
      case this.API_EVENT.delete:
        return 'Deleted';
      case this.API_EVENT.pending:
        return 'Pending';
      case this.API_EVENT.success:
        return 'Success';
      case this.API_EVENT.cancel:
        return 'Cancelled';
      case this.API_EVENT.expire:
        return 'Expired';
      case this.API_EVENT.ios:
        return 'iOS';
      case this.API_EVENT.android:
        return 'Android';
      case this.API_EVENT.Technical:
        return 'Technical Support or Issue';
      case this.API_EVENT.Feedback:
        return 'Feedback';
      case this.API_EVENT.Delivered:
        return 'Delivered';
      case this.API_EVENT.inAPP:
        return 'In App';
      case this.API_EVENT.email:
        return 'Email';
      case this.API_EVENT.push:
        return 'Push';
      default:
        return '-';
    }
  }
}

// case this.API_EVENT.block:
//   return extraArgument == "User"
//     ? "Blocked"
//     : extraArgument == "Category"
//     ? "Inactive"
//     : "Blocked";
