import { TestBed } from '@angular/core/testing';

import { Gestionnaire } from './gestionnaire';

describe('Gestionnaire', () => {
  let service: Gestionnaire;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Gestionnaire);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
