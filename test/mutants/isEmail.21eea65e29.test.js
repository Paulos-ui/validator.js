import test from '../testFunctions';

describe('isEmail (mutant 21eea65e29)', () => {
  it('requires the quoted local part to match from its start when utf8 local parts are disabled', () => {
    test({
      validator: 'isEmail',
      args: [{ allow_utf8_local_part: false }],
      valid: [
        '"a b"@example.com',
      ],
      invalid: [
        '"\x00a"@example.com',
      ],
    });
  });
});
