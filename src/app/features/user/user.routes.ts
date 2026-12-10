import { Routes } from "@angular/router";
import { UserComponent } from "./user.component";
import { COMPANY_MANAGEMENT_DETAILS, USER_MANAGEMENT_DETAILS } from "src/app/constants/routes";

export const UM_Routes: Routes = [
  {
    path: "",
    component: UserComponent,
    children: [
      {
        path: "",
        loadComponent: () =>
          import("./_pages/user-listing/user-listing.component").then((c) => c.UserListingComponent),
      },
      {
        path: `${USER_MANAGEMENT_DETAILS.path}/:userId`,
        loadComponent: () =>
          import("./_pages/user-details/user-details.component").then((c) => c.UserDetailsComponent),
      },
      {
        path: `${COMPANY_MANAGEMENT_DETAILS.path}/:userId`,
        loadComponent: () =>
          import("./_pages/business-details/business-details.component").then((c) => c.BusinessDetailsComponent),
      },
    ],
  },
];
