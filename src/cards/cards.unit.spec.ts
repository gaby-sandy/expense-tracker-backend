import { CardsController } from './cards.controller.js';
import { CardsService } from './cards.service.js';

describe('Cards componentes', () => {
  it('instancia o controlador e o serviço', () => {
    expect(new CardsService()).toBeInstanceOf(CardsService);
    expect(new CardsController()).toBeInstanceOf(CardsController);
  });
});
