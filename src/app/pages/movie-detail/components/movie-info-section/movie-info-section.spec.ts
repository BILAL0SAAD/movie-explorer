import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieInfoSection } from './movie-info-section';

describe('MovieInfoSection', () => {
  let component: MovieInfoSection;
  let fixture: ComponentFixture<MovieInfoSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieInfoSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieInfoSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
