import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContactUsComponents } from './contact-us-components';

describe('ContactUsComponents', () => {
  let component: ContactUsComponents;
  let fixture: ComponentFixture<ContactUsComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactUsComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(ContactUsComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
