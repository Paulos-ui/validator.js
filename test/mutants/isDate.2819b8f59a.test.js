import test from '../testFunctions';

describe('isDate (mutant 2819b8f59a)', () => {
  it('uses the 19xx century for a two-digit year equal to the current year modulo 100', () => {
    // Pin the clock to 2000 so the current year modulo 100 is 0. Two-digit year "00"
    // is then 1900 (not a leap year) in the original code, so Feb 29 is invalid.
    // The mutated `>=` comparison would treat it as 2000 (a leap year) and accept it.
    const RealDate = Date;
    const fixedNow = new RealDate(2000, 5, 1).getTime();
    global.Date = function FixedDate(...args) {
      return args.length ? new RealDate(...args) : new RealDate(fixedNow);
    };
    try {
      test({
        validator: 'isDate',
        args: ['YY/MM/DD'],
        valid: ['00/02/28'],
        invalid: ['00/02/29'],
      });
    } finally {
      global.Date = RealDate;
    }
  });
});
