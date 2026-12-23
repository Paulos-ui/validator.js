import assert from 'assert';
import isURL from '../../src/lib/isURL';

describe('isURL (mutant 8bb8a5007e)', () => {
  it('rejects malformed hosts when require_host is false and the host part is non-empty', () => {
    const opts = { require_host: false };
    assert.strictEqual(isURL('http://-foo.com', opts), false);
    assert.strictEqual(isURL('http://exa_mple.com', opts), false);
  });

  it('still accepts a valid host when require_host is false', () => {
    assert.strictEqual(isURL('http://example.com', { require_host: false }), true);
  });
});
