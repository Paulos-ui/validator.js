import assert from 'assert';
import isEmail from '../../src/lib/isEmail';

describe('isEmail (mutant 9be205fc5e)', () => {
  it('rejects a display-name address when allow_display_name is not set', () => {
    assert.strictEqual(isEmail('Name <valid@example.com>'), false);
    assert.strictEqual(isEmail('Name <valid@example.com>', { allow_display_name: true }), true);
  });
});
