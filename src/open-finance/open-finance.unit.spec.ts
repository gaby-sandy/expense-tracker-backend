import { OpenFinanceController } from './open-finance.controller.js';
import { OpenFinanceService } from './open-finance.service.js';

describe('Open Finance componentes', () => {
  it('instancia o controlador e o serviço', () => {
    expect(new OpenFinanceService()).toBeInstanceOf(OpenFinanceService);
    expect(new OpenFinanceController()).toBeInstanceOf(OpenFinanceController);
  });
});
