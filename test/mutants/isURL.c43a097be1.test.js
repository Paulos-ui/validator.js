import test from '../testFunctions';

describe('isURL (mutant c43a097be1)', () => {
  it('rejects a hostname that still contains an extra @ after the auth part', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: [
        'http://user@example.com',
      ],
      invalid: [
        'http://user@ex@ample.com',
      ],
    });
  });
});
