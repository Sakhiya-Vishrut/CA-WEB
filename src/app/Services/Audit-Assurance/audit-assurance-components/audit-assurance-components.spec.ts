import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuditAssuranceComponents } from './audit-assurance-components';

describe('AuditAssuranceComponents', () => {
  let component: AuditAssuranceComponents;
  let fixture: ComponentFixture<AuditAssuranceComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuditAssuranceComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(AuditAssuranceComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
