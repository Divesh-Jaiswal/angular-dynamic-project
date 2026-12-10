import { Routes } from "@angular/router";
import { CmsComponent } from "./cms.component";
import { BILLING_TERMS_BUSINESS, BILLING_TERMS_CUSTOMER, FAQS_BUSINESS, FAQS_CUSTOMER, HELP_AND_SUPPORT_BUSINESS, HELP_AND_SUPPORT_CUSTOMER, PRIVACY_POLICY_BUSINESS, PRIVACY_POLICY_CUSTOMER, TERMS_CONDITIONS_BUSINESS, TERMS_CONDITIONS_CUSTOMER } from "src/app/constants/routes";

export const CmsRoutes: Routes = [
  {
    path: "",
    component: CmsComponent,
    children: [
      { path: "", redirectTo: PRIVACY_POLICY_CUSTOMER.path, pathMatch: "full" },
      /**
       * @CUSTOMER_CMS_ROUTES
      */
      {
        path: PRIVACY_POLICY_CUSTOMER.path,
        loadComponent: () =>
          import("./pages/privacy-policy/privacy-policy.component").then(
            (c) => c.PrivacyPolicyComponent
          ),
      },
      {
        path: TERMS_CONDITIONS_CUSTOMER.path,
        loadComponent: () =>
          import("./pages/terms-conditions/terms-conditions.component").then(
            (c) => c.TermsConditionsComponent
          ),
      },
      {
        path: BILLING_TERMS_CUSTOMER.path,
        loadComponent: () =>
          import("./pages/billing-terms/billing-terms.component").then(
            (c) => c.BillingTermsComponent
          ),
      },
      {
        path: HELP_AND_SUPPORT_CUSTOMER.path,
        loadComponent: () =>
          import("./pages/help-and-support/help-and-support.component").then(
            (c) => c.HelpAndSupportComponent
          ),
      },
      {
        path: FAQS_CUSTOMER.path,
        loadComponent: () =>
          import("./pages/faqs/faqs.component").then((c) => c.FaqsComponent),
      },

      /**
       * @BUSINESS_CMS_ROUTES
       */
      {
        path: PRIVACY_POLICY_BUSINESS.path,
        loadComponent: () =>
          import("./pages/privacy-policy/privacy-policy.component").then(
            (c) => c.PrivacyPolicyComponent
          ),
      },
      {
        path: TERMS_CONDITIONS_BUSINESS.path,
        loadComponent: () =>
          import("./pages/terms-conditions/terms-conditions.component").then(
            (c) => c.TermsConditionsComponent
          ),
      },
      {
        path: BILLING_TERMS_CUSTOMER.path,
        loadComponent: () =>
          import("./pages/billing-terms/billing-terms.component").then(
            (c) => c.BillingTermsComponent
          ),
      },
      {
        path: HELP_AND_SUPPORT_CUSTOMER.path,
        loadComponent: () =>
          import("./pages/help-and-support/help-and-support.component").then(
            (c) => c.HelpAndSupportComponent
          ),
      },
      {
        path: FAQS_BUSINESS.path,
        loadComponent: () =>
          import("./pages/faqs/faqs.component").then((c) => c.FaqsComponent),
      },
    ],
  },
];
