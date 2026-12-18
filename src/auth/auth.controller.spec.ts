import { AuthController } from './auth.controller.js';

describe('AuthController', () => {
  it('deve ser instanciável com AuthService', () => {
    const controller = new AuthController({} as any);

    expect(controller).toBeInstanceOf(AuthController);
  });
});
