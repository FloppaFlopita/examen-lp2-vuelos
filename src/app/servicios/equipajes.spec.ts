import { TestBed } from '@angular/core/testing';

import { Equipajes } from './equipajes';

describe('Equipajes', () => {
  let service: Equipajes;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Equipajes);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
