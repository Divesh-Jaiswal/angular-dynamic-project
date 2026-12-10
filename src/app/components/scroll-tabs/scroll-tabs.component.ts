import {
  Component,
  Input,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { LANGUAGES_VALUE } from 'src/app/constants/constant';
import { SelectLanguageComponent } from '../select-language/select-language.component';


const MODULES = [
  MatTabsModule,
  RouterOutlet,
  RouterModule,
  SelectLanguageComponent
]

@Component({
  selector: 'app-scroll-tabs',
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: './scroll-tabs.component.html',
  styleUrls: ['./scroll-tabs.component.scss'],
})
export class ScrollTabsComponent {
  @Input() ptabs: string[] = [];
  currentLanguage = LANGUAGES_VALUE.ENGLISH;
}
