import { TestBed } from '@angular/core/testing';

import { PrivacyDialogService } from './privacy-dialog';

describe('PrivacyDialog', () => {
  let service: PrivacyDialogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PrivacyDialogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
