import assert from 'assert';
import isEmail from '../../src/lib/isEmail';

describe('isEmail (mutant 7805c8777d)', () => {
  it('rejects a local part that contains a raw @ before the domain', () => {
    assert.strictEqual(isEmail('a@b@example.com'), false);
    assert.strictEqual(isEmail('foo@bar@example.com'), false);
  });
});
