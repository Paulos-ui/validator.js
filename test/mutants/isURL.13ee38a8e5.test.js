import test from '../testFunctions';

describe('isURL (mutant 13ee38a8e5)', () => {
  it('rejects userinfo with more than one colon when the auth starts with a colon', () => {
    test({
      validator: 'isURL',
      invalid: [
        'http://:a:b@example.com',
      ],
    });
  });
});
