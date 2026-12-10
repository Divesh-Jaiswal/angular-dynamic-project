import { Component, Input, OnChanges } from '@angular/core';
import { LANGUAGES } from 'src/app/constants/constant';
import { CommonService } from 'src/app/services/common/common.service';
import { ButtonComponent } from '../button/button.component';

@Component({
  selector: 'app-select-language',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './select-language.component.html',
  styleUrl: './select-language.component.scss'
})
export class SelectLanguageComponent implements OnChanges {
  @Input() currentlanguage: string;
  languageOptions = LANGUAGES;
  constructor(private readonly _commonService: CommonService){
  }
  ngOnChanges(): void {
    if (this.currentlanguage && this.currentlanguage !== this._commonService.selecetdLanguage) {
      this.languageChange(this.currentlanguage);
    }
  }
  languageChange(language: string) {
    this.currentlanguage = language;
    this._commonService.selecetdLanguage = language;
    this._commonService.languageChange.next(language);
  }
}
