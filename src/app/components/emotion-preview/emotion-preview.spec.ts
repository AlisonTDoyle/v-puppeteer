import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmotionPreview } from './emotion-preview';

describe('EmotionPreview', () => {
  let component: EmotionPreview;
  let fixture: ComponentFixture<EmotionPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmotionPreview],
    }).compileComponents();

    fixture = TestBed.createComponent(EmotionPreview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
