import test from '../testFunctions';

// Exactly 254 characters: the maximum length that isEmail must still accept.
const local = 'a'.repeat(64);
const domain = `${'a'.repeat(63)}.${'b'.repeat(63)}.${'c'.repeat(61)}`;
const max_length_email = `${local}@${domain}`;

describe('isEmail (mutant cb8fa62fde)', () => {
  it('accepts an address of exactly the maximum length (254 characters)', () => {
    if (max_length_email.length !== 254) {
      throw new Error(`fixture length is ${max_length_email.length}, expected 254`);
    }
    test({
      validator: 'isEmail',
      valid: [max_length_email],
    });
  });
});
