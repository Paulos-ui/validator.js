import test from '../testFunctions';

describe('isURL (mutant e616864d29)', () => {
  it('rejects a port that starts with a non-digit even if it ends with digits', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: [
        'http://example.com:80',
      ],
      invalid: [
        'http://example.com:x80',
      ],
    });
  });
});
