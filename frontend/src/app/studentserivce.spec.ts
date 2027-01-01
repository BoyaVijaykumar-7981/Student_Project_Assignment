import { TestBed } from '@angular/core/testing';
import { Studentserivce } from './studentserivce';

describe('Studentserivce', () => {
  let service: Studentserivce;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Studentserivce);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
