import { Routes } from "@angular/router";
import {
  DASHBOARD,
  PROFILE,
  STATIC_CONTENT_BUSINESS,
  STATIC_CONTENT_CUSTOMER,
  USER_MANAGEMENT,
} from "src/app/constants/routes";
import { LayoutsComponent } from "./layouts.component";

export const LAYOUT_ROUTES: Routes = [
  {
    path: "",
    component: LayoutsComponent,
    children: [
      { path: "", redirectTo: DASHBOARD.path, pathMatch: "full" },
      {
        path: DASHBOARD.path,
        loadChildren: () => import("../features/dashboard/dashboard.routes").then((c) => c.DB_ROUTES),
      },
      {
        path: USER_MANAGEMENT.path,
        loadChildren: () => import("../features/user/user.routes").then((m) => m.UM_Routes),
      },
      {
        path: STATIC_CONTENT_CUSTOMER.path,
        loadChildren: () => import("../features/cms/cms.routes").then((r) => r.CmsRoutes),
      },
      {
        path: STATIC_CONTENT_BUSINESS.path,
        loadChildren: () => import("../features/cms/cms.routes").then((r) => r.CmsRoutes),
      },
      {
        path: PROFILE.path,
        loadChildren: () => import("../features/profile/profile.routes").then((r) => r.ProfileRoutes),
      },
    ],
  },
];
