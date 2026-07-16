import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LitigationeComponents } from './litigatione-components';

describe('LitigationeComponents', () => {
  let component: LitigationeComponents;
  let fixture: ComponentFixture<LitigationeComponents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LitigationeComponents],
    }).compileComponents();

    fixture = TestBed.createComponent(LitigationeComponents);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
