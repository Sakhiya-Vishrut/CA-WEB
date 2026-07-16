import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdvisoryComponents } from './advisory-components';

describe('AdvisoryComponents', () => {
  let component: AdvisoryComponents;
  let fixture: ComponentFixture<AdvisoryComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdvisoryComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(AdvisoryComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
