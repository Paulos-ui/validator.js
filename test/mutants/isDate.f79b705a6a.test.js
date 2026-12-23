import test from '../testFunctions';

describe('isDate (mutant f79b705a6a)', () => {
  it('uses the 2000s century for two-digit years below the current year and keeps leap-day validity', () => {
    // "00" is below the current two-digit year, so it maps to 2000 (a leap year).
    // The mutant always maps to 1900 (not a leap year), which rejects 29/02.
    test({
      validator: 'isDate',
      args: ['YY/MM/DD'],
      valid: ['00/02/29'],
      invalid: ['00/02/30'],
    });
  });
});
