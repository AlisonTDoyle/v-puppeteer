import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaceTracker } from './face-tracker';

describe('FaceTracker', () => {
  let component: FaceTracker;
  let fixture: ComponentFixture<FaceTracker>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaceTracker],
    }).compileComponents();

    fixture = TestBed.createComponent(FaceTracker);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
