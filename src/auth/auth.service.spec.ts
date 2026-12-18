import { AuthService } from './auth.service.js';

describe('AuthService', () => {
  it('deve ser instanciável com suas dependências', () => {
    const service = new AuthService(
      {} as any,
      {} as any,
      {} as any,
      {} as any,
    );

    expect(service).toBeInstanceOf(AuthService);
  });
});
