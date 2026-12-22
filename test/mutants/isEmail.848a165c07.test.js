import test from '../testFunctions';

describe('isEmail (mutant 848a165c07)', () => {
  it('rejects a quoted local part with an unescaped double quote inside', () => {
    test({
      validator: 'isEmail',
      args: [{ allow_utf8_local_part: true }],
      valid: [
        '"a\\"b"@example.com',
      ],
      invalid: [
        '"a"b"@example.com',
      ],
    });
  });
});
