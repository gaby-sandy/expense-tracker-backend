import { TransactionsService } from './transactions.service.js';

describe('TransactionsService', () => {
  it('deve ser instanciável', () => {
    expect(new TransactionsService()).toBeInstanceOf(TransactionsService);
  });
});
