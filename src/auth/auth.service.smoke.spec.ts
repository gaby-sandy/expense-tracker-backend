import { AuthService } from './auth.service.js';

describe('AuthService smoke', () => {
  it('deve ser instanciável', () => {
    expect(new AuthService({} as any, {} as any, {} as any, {} as any)).toBeInstanceOf(AuthService);
  });
});
