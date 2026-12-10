import { Routes } from "@angular/router";
import { NotificationComponent } from "./notification.component";
import { ADD_NOTIFICATION } from "src/app/constants/routes";

export const NotificationRoutes: Routes = [
  {
    path: "",
    component: NotificationComponent,
    children: [
      {
        path: "",
        loadComponent: () =>
          import(
            "./pages/notification-listing/notification-listing.component"
          ).then((c) => c.NotificationListingComponent),
      },

      {
        path: ADD_NOTIFICATION.path,
        loadComponent: () =>
          import("./pages/add-notification/add-notification.component").then(
            (c) => c.AddNotificationComponent
          ),
      },
    ],
  },
];
