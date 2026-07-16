import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GSTComponents } from './gst-components';

describe('GSTComponents', () => {
  let component: GSTComponents;
  let fixture: ComponentFixture<GSTComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GSTComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(GSTComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
