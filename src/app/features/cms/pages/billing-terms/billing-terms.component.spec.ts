import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingTermsComponent } from './billing-terms.component';

describe('BillingTermsComponent', () => {
  let component: BillingTermsComponent;
  let fixture: ComponentFixture<BillingTermsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillingTermsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BillingTermsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
