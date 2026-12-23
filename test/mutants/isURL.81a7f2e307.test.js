import test from '../testFunctions';

describe('isURL (mutant 81a7f2e307)', () => {
  it('rejects URLs whose port section contains more than one colon', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: [
        'http://example.com:80',
      ],
      invalid: [
        'http://example.com:80:90',
        'http://example.com:1:2',
      ],
    });
  });
});
