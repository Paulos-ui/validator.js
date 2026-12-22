import test from '../testFunctions';

describe('isEmail (mutant 14528a0182)', () => {
  it('rejects quoted local parts containing characters outside the quoted-string grammar when utf8 local parts are disabled', () => {
    test({
      validator: 'isEmail',
      args: [{ allow_utf8_local_part: false }],
      valid: [
        '"john doe"@example.com',
      ],
      invalid: [
        '"test\u0000"@example.com',
        '"a"b"@example.com',
      ],
    });
  });
});
