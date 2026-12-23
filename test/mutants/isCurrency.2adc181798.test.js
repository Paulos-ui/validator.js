import test from '../testFunctions';

describe('isCurrency (mutant 2adc181798)', () => {
  it('rejects a space between digits and a trailing symbol when allow_space_after_digits is not set', () => {
    test({
      validator: 'isCurrency',
      args: [{ symbol: '€', symbol_after_digits: true }],
      valid: ['10€', '10.00€'],
      invalid: ['10 €', '10 .00€'],
    });
  });
});
