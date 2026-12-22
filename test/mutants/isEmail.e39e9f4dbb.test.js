import assert from 'assert';
import isEmail from '../../src/lib/isEmail';

describe('isEmail (mutant e39e9f4dbb)', () => {
  it('rejects a quoted local part whose content has a disallowed control character', () => {
    // The quoted-local-part regex must match the whole content; a control
    // character (\x00) is not allowed, so the address is invalid.
    assert.strictEqual(isEmail('"a\u0000"@example.com'), false);
  });

  it('still accepts a quoted local part with only allowed characters', () => {
    assert.strictEqual(isEmail('"a b"@example.com'), true);
  });
});
