import { JwtAuthGuard } from './jwt-auth.guard.js';

describe('JwtAuthGuard', () => {
  const createContext = () => ({
    getHandler: vi.fn(),
    getClass: vi.fn(),
  }) as any;

  it('permite rotas públicas sem autenticação', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue(true),
    };
    const guard = new JwtAuthGuard(reflector as any);

    expect(guard.canActivate(createContext())).toBe(true);
  });

  it('delegação ao Passport em rotas privadas', () => {
    const reflector = {
      getAllAndOverride: vi.fn().mockReturnValue(false),
    };
    const guard = new JwtAuthGuard(reflector as any);
    const parentPrototype = Object.getPrototypeOf(JwtAuthGuard.prototype);
    const passportCanActivate = vi
      .spyOn(parentPrototype, 'canActivate')
      .mockReturnValue(true as any);

    expect(guard.canActivate(createContext())).toBe(true);
    expect(passportCanActivate).toHaveBeenCalledOnce();
  });
});
