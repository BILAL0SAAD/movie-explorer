import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelatedMovies } from './related-movies';

describe('RelatedMovies', () => {
  let component: RelatedMovies;
  let fixture: ComponentFixture<RelatedMovies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RelatedMovies]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RelatedMovies);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
