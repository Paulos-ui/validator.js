import assert from 'assert';
import isDate from '../../src/lib/isDate';

describe('isDate (mutant 7bd40de93e)', () => {
  it('maps a two-digit year equal to the current year to 19xx, not 20xx', () => {
    const RealDate = Date;
    // Pin the current year to 2000 so that parsedYear (0) equals currentYearLastTwoDigits (0).
    function FixedDate(...args) {
      if (args.length === 0) return new RealDate(2000, 0, 1);
      return new RealDate(...args);
    }
    global.Date = FixedDate;
    try {
      // Original: 0 < 0 is false, so year is 1900 (not leap) and 29 Feb is invalid.
      // Mutated: 0 <= 0 is true, so year is 2000 (leap) and 29 Feb is valid.
      assert.strictEqual(isDate('00/02/29', 'YY/MM/DD'), false);
    } finally {
      global.Date = RealDate;
    }
  });
});
