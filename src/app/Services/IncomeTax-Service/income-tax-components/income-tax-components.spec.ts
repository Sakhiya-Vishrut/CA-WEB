import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IncomeTaxComponents } from './income-tax-components';

describe('IncomeTaxComponents', () => {
  let component: IncomeTaxComponents;
  let fixture: ComponentFixture<IncomeTaxComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IncomeTaxComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(IncomeTaxComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
