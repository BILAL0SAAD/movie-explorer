import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserReviewSection } from './user-review-section';

describe('UserReviewSection', () => {
  let component: UserReviewSection;
  let fixture: ComponentFixture<UserReviewSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserReviewSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserReviewSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
