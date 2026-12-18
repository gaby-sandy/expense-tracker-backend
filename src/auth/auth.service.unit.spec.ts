import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DataSource } from 'typeorm';
import { AuthSession } from './entities/auth-session.entity.js';
import { AuthService } from './auth.service.js';
import { PasswordService } from './passwordService/password.service.js';
import { UsersService } from '../users/users.service.js';

describe('AuthService', () => {
  let service: AuthService;
  let usersService: any;
  let passwordService: any;
  let jwtService: any;
  let sessionRepository: any;
  let dataSource: any;

  beforeEach(async () => {
    usersService = {
      create: vi.fn(),
      findByEmailWithPassword: vi.fn(),
      findById: vi.fn(),
    };
    passwordService = {
      hash: vi.fn().mockResolvedValue('password-hash'),
      verify: vi.fn(),
    };
    jwtService = { signAsync: vi.fn() };
    sessionRepository = {
      create: vi.fn(),
      save: vi.fn(),
      update: vi.fn().mockResolvedValue({ affected: 1 }),
    };
    dataSource = {
      transaction: vi.fn(),
      getRepository: vi.fn().mockReturnValue(sessionRepository),
    };

    service = new AuthService(
      usersService as unknown as UsersService,
      passwordService as unknown as PasswordService,
      jwtService as unknown as JwtService,
      dataSource as unknown as DataSource,
    );

    await service.onModuleInit();
  });

  it('gera o hash usado para proteger login de usuário inexistente', () => {
    expect(passwordService.hash).toHaveBeenCalledWith(expect.any(String));
  });

  it('cria o usuário com senha criptografada e retorna dados públicos', async () => {
    usersService.create.mockResolvedValue({
      id: 'user-1',
      name: 'Maria Silva',
      email: 'maria@example.com',
    });

    await expect(service.register({
      name: 'Maria Silva',
      email: 'maria@example.com',
      password: 'senha-segura-123',
    })).resolves.toEqual({
      id: 'user-1',
      name: 'Maria Silva',
      email: 'maria@example.com',
    });

    expect(passwordService.hash).toHaveBeenCalledWith('senha-segura-123');
    expect(usersService.create).toHaveBeenCalledWith({
      name: 'Maria Silva',
      email: 'maria@example.com',
      passwordHash: 'password-hash',
    });
  });

  it('cria uma sessão e retorna o token de acesso no login', async () => {
    usersService.findByEmailWithPassword.mockResolvedValue({
      id: 'user-1',
      isActive: true,
      passwordHash: 'stored-password-hash',
    });
    passwordService.verify.mockResolvedValue(true);
    sessionRepository.create.mockReturnValue({ id: 'session-1', userId: 'user-1' });
    sessionRepository.save.mockResolvedValue({ id: 'session-1', userId: 'user-1' });
    jwtService.signAsync.mockResolvedValue('access-token');
    dataSource.transaction.mockImplementation(async (callback: (manager: any) => unknown) =>
      callback({ getRepository: vi.fn().mockReturnValue(sessionRepository) }),
    );

    await expect(service.login({
      email: 'maria@example.com',
      password: 'senha-segura-123',
    })).resolves.toEqual({
      accessToken: 'access-token',
      tokenType: 'Bearer',
      expiresIn: 900,
    });

    expect(passwordService.verify).toHaveBeenCalledWith('senha-segura-123', 'stored-password-hash');
    expect(sessionRepository.create).toHaveBeenCalledWith({
      userId: 'user-1',
      expiresAt: expect.any(Date),
      revokedAt: null,
    });
    expect(jwtService.signAsync).toHaveBeenCalledWith({ sub: 'user-1', sid: 'session-1' });
  });

  it('usa o dummy hash e rejeita usuário inexistente', async () => {
    usersService.findByEmailWithPassword.mockResolvedValue(null);
    passwordService.verify.mockResolvedValue(false);

    await expect(service.login({
      email: 'desconhecido@example.com',
      password: 'senha-qualquer',
    })).rejects.toBeInstanceOf(UnauthorizedException);

    expect(passwordService.verify).toHaveBeenCalledWith('senha-qualquer', 'password-hash');
  });

  it('rejeita login com senha inválida', async () => {
    usersService.findByEmailWithPassword.mockResolvedValue({
      id: 'user-1',
      isActive: true,
      passwordHash: 'stored-password-hash',
    });
    passwordService.verify.mockResolvedValue(false);

    await expect(service.login({
      email: 'maria@example.com',
      password: 'senha-incorreta',
    })).rejects.toThrow('Credenciais inválidas');
  });

  it('rejeita login de usuário inativo', async () => {
    usersService.findByEmailWithPassword.mockResolvedValue({
      id: 'user-1',
      isActive: false,
      passwordHash: 'stored-password-hash',
    });
    passwordService.verify.mockResolvedValue(true);

    await expect(service.login({
      email: 'maria@example.com',
      password: 'senha-segura-123',
    })).rejects.toThrow('Credenciais inválidas');
  });

  it('retorna dados públicos no método me', async () => {
    usersService.findById.mockResolvedValue({
      id: 'user-1',
      name: 'Maria Silva',
      email: 'maria@example.com',
      isActive: true,
    });

    await expect(service.me('user-1')).resolves.toEqual({
      id: 'user-1',
      name: 'Maria Silva',
      email: 'maria@example.com',
    });
  });

  it('rejeita me para usuário inexistente ou inativo', async () => {
    usersService.findById.mockResolvedValueOnce(null);
    await expect(service.me('unknown')).rejects.toBeInstanceOf(UnauthorizedException);

    usersService.findById.mockResolvedValueOnce({ id: 'user-1', isActive: false });
    await expect(service.me('user-1')).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('revoga a sessão informada no logout', async () => {
    await service.logout('user-1', 'session-1');

    expect(dataSource.getRepository).toHaveBeenCalledWith(AuthSession);
    expect(sessionRepository.update).toHaveBeenCalledWith(
      { id: 'session-1', userId: 'user-1', revokedAt: expect.anything() },
      { revokedAt: expect.any(Date) },
    );
  });

  it('revoga todas as sessões ativas no logoutAll', async () => {
    await service.logoutAll('user-1');

    expect(dataSource.getRepository).toHaveBeenCalledWith(AuthSession);
    expect(sessionRepository.update).toHaveBeenCalledWith(
      { userId: 'user-1', revokedAt: expect.anything() },
      { revokedAt: expect.any(Date) },
    );
  });
});
