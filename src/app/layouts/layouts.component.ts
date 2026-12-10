import { Component } from "@angular/core";
import { HeaderComponent } from "./header/header.component";
import { SidebarComponent } from "./sidebar/sidebar.component";
import { CommonModule } from "@angular/common";
import { RouterOutlet } from "@angular/router";
import { BreadcrumbComponent } from "../components/breadcrumb/breadcrumb.component";
const MODULES = [
  HeaderComponent,
  RouterOutlet,
  SidebarComponent,
  BreadcrumbComponent,
];
@Component({
  selector: "app-layouts",
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: "./layouts.component.html",
  styleUrl: "./layouts.component.scss",
})
export class LayoutsComponent {}
