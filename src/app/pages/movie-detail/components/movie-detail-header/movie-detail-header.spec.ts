import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieDetailHeader } from './movie-detail-header';

describe('MovieDetailHeader', () => {
  let component: MovieDetailHeader;
  let fixture: ComponentFixture<MovieDetailHeader>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieDetailHeader]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieDetailHeader);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
