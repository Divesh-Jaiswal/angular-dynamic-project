import { Component } from '@angular/core';
import { BreadcrumbService } from 'src/app/components/breadcrumb/breadcrumb.service';
import { UnderDevelopmentComponent } from 'src/app/components/under-development/under-development.component';
import { BC_DASHBOARD } from 'src/app/constants/breadcrumb-routes';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [UnderDevelopmentComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {
  constructor(private readonly _breadcrumbService: BreadcrumbService) {
    this._breadcrumbService.setBreadcrumb(BC_DASHBOARD);
  }
}
