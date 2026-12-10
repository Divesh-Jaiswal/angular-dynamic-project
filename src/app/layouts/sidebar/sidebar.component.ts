import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterModule } from '@angular/router';
import { MatListModule } from '@angular/material/list';
import { ToastService } from 'src/app/components/toast-notification/toast.service';
import { AbsoluteRoutePipe } from 'src/app/pipes/absolute-route/absolute-route.pipe';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatListModule,
    RouterModule,
    AbsoluteRoutePipe,
  ],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  constructor(
    private _router: Router, // private _account: AccountService,
    private _toast: ToastService
  ) {}
  underDevelopment() {
    this._toast.info('Under Development');
  }
}
