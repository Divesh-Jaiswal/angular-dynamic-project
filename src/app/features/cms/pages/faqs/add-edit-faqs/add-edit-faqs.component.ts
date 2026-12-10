import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { SafePipe } from '../../../../../pipes/safe/safe.pipe';
import { DataLoaderComponent } from '../../../../../components/data-loader/data-loader.component';
import { QuillModule } from "ngx-quill";
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CmsService } from '../../../service/cms.service';
import { ToastService } from '../../../../../components/toast-notification/toast.service';
import { Subscription } from 'rxjs';
import { LANGUAGES_VALUE, STATIC_CONTENT_CONST } from '../../../../../constants/constant';
import { ApiResponse, IFaqForm } from '../../../../../constants/interface';
import { STRING_CONST } from '../../../../../constants/string';
import { BreadcrumbService } from '../../../../../components/breadcrumb/breadcrumb.service';
import { CommonService } from 'src/app/services/common/common.service';

const MODULES = [
  MatButtonModule,
  QuillModule,
  ReactiveFormsModule,
  SafePipe,
  DataLoaderComponent,
  MatFormFieldModule,
  MatIconModule,
  MatTooltipModule,
  MatInputModule,
];

@Component({
  selector: 'app-add-edit-faqs',
  standalone: true,
  imports: [CommonModule, ...MODULES],
  templateUrl: './add-edit-faqs.component.html',
  styleUrls: ['./add-edit-faqs.component.scss']
})
export class AddEditFaqsComponent {

  isApiCallInProgress = false;
  showBtn = true;
  faqForm: FormGroup<IFaqForm>;
  edit: boolean = false;
  subscriptions: Subscription[] = [];
  stringConst = STRING_CONST;
  modules = {
    toolbar: [
      [{ header: [1, 2, false] }],
      ["bold", "italic", "underline"],

      [{ list: "ordered" }, { list: "bullet" }],
    ],
  };
  constructor(
    public _dialogRef: MatDialogRef<AddEditFaqsComponent>,
    @Inject(MAT_DIALOG_DATA) public data,
    private _fb: FormBuilder,
    private _toast: ToastService,
    private _cms: CmsService,
    private readonly _commonService: CommonService,
    private _bc:BreadcrumbService
  ) { }
  ngOnInit(): void {
    this.isApiCallInProgress = true;
    this.createForm();
    if (this.data && this.data._id) {
      this.edit = true;
      this.fetchCategoryDetails();
      // this._bc.setBreadcrumb(BC_EDIT_FAQS);
    } else {
      // this._bc.setBreadcrumb(BC_ADD_FAQS);
      setTimeout(() => {
        this.isApiCallInProgress = false;
      }, 0);
    }
  }

  createForm() {
    this.faqForm = this._fb.group({
      question: ["", Validators.required],
      answer: ["", Validators.required],
    });
  }
  get f() {
    return this.faqForm.controls;
  }

  fetchCategoryDetails() {
    this.faqForm.patchValue(this.data);
    this.isApiCallInProgress = false;
  }

  updateContentHandler() {
    if (!this.faqForm.valid) return;
    let faqData = {
      questionAr: this.f[this.stringConst.QUESTION].value,
      answerAr: this.f[this.stringConst.ANSWER].value,
    }
    if (this._commonService.selecetdLanguage === LANGUAGES_VALUE.ENGLISH) {
      faqData[STATIC_CONTENT_CONST.QUESTION_EN] = this.f[this.stringConst.QUESTION].value;
      faqData[STATIC_CONTENT_CONST.ANSWER_EN] = this.f[this.stringConst.ANSWER].value;
      delete faqData[STATIC_CONTENT_CONST.QUESTION_AR];
      delete faqData[STATIC_CONTENT_CONST.ANSWER_AR];
    }
    if (this.data && this.data[this.stringConst.ID]) {
      this.updateFaq(faqData);
    } else {
      this.addFaq(faqData);
    }
  }
  addFaq(payload) {
    this._cms.addFaq(payload).subscribe({
      next: (res: ApiResponse) => {
        // this._toast.success(`FAQ ${ADDED_SUCCESFULLY}`);
        this.closePopup(true);
      },
      error: () => {
        this.closePopup(false);
      }
    });
  }
  updateFaq(faqData) {
    let reqData = faqData;
    reqData[STATIC_CONTENT_CONST.FAQS_ID] = this.data[this.stringConst.ID];
    this._cms.updateFaq(reqData).subscribe({
      next: (res: ApiResponse) => {
        this._toast.success(res.message);
        this.closePopup(true);
      },
      error: () => {
        this.closePopup(false);
      }
    });
  }

  closePopup(res: boolean = false) {
    this._dialogRef.close(res);
  }

}
