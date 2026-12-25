import { TestBed } from '@angular/core/testing';

import { Watchlists } from './watchlists';

describe('Watchlists', () => {
  let service: Watchlists;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Watchlists);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
