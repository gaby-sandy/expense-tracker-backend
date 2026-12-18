import { AuthController } from './auth.controller.js';

describe('AuthController', () => {
  it('delega register ao AuthService', async () => {
    const authService = { register: vi.fn().mockResolvedValue({ id: '1' }), login: vi.fn() };
    const controller = new AuthController(authService as any);
    const dto = { name: 'Maria', email: 'maria@example.com', password: 'senha-segura-123' };

    await expect(controller.register(dto)).resolves.toEqual({ id: '1' });
    expect(authService.register).toHaveBeenCalledWith(dto);
  });

  it('delega login ao AuthService', async () => {
    const authService = { register: vi.fn(), login: vi.fn().mockResolvedValue({ accessToken: 'token' }) };
    const controller = new AuthController(authService as any);
    const dto = { email: 'maria@example.com', password: 'senha-segura-123' };

    await expect(controller.login(dto)).resolves.toEqual({ accessToken: 'token' });
    expect(authService.login).toHaveBeenCalledWith(dto);
  });
});
