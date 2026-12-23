import test from '../testFunctions';

describe('isDate (mutant e77fca8e1e)', () => {
  it('uses the delimiter present in a custom format, not the first delimiter', () => {
    test({
      validator: 'isDate',
      args: [{ format: 'YYYY-MM-DD' }],
      valid: ['2020-01-02'],
      invalid: [],
    });
  });
});
