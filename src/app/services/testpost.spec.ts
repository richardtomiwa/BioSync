import { TestBed } from '@angular/core/testing';
import { Testpost } from './testpost';

describe('Testpost', () => {
  let service: Testpost;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Testpost);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
