import test from '../testFunctions';

describe('isURL (mutant 319c47f93f)', () => {
  it('rejects ports with trailing non-digit characters', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: [
        'http://example.com:80',
      ],
      invalid: [
        'http://example.com:80abc',
        'http://example.com:8080x',
      ],
    });
  });
});
