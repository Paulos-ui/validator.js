import test from '../testFunctions';

describe('isCurrency (mutant 732b1dcc22)', () => {
  it('places the negative sign before the symbol by default, not between symbol and digits', () => {
    test({
      validator: 'isCurrency',
      valid: ['-$10', '-10'],
      invalid: ['$-10'],
    });
  });
});
