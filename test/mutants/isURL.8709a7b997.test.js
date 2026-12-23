import test from '../testFunctions';

describe('isURL (mutant 8709a7b997)', () => {
  it('treats a scheme followed by a digit later in the string as a protocol, not a port', () => {
    test({
      validator: 'isURL',
      args: [],
      valid: [
        'http:abc1.com',
        'ftp:a1.example.com',
      ],
      invalid: [],
    });
  });
});
