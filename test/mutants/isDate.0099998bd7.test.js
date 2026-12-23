import test from '../testFunctions';

describe('isDate (mutant 0099998bd7)', () => {
  it('rejects a format whose DD/MM/YYYY tail is preceded by an unrecognised prefix', () => {
    test({
      validator: 'isDate',
      args: ['a/DD/MM/YYYY'],
      valid: [],
      invalid: ['a/01/02/2020'],
    });
  });
});
