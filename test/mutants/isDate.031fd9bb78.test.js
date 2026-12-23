import test from '../testFunctions';

describe('isDate (mutant 031fd9bb78)', () => {
  it('rejects a format whose mm-dd-yyyy part is not at the start of the format', () => {
    test({
      validator: 'isDate',
      args: [{ format: 'xx-mm-dd-yyyy' }],
      valid: [],
      invalid: ['ab-12-25-2020'],
    });
  });
});
