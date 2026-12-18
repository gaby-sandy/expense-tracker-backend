import { UnauthorizedException } from '@nestjs/common';
import { JwtStrategy } from './jwt.strategy.js';

describe('JwtStrategy', () => {
  it('valida payload e retorna identidade da sessão ativa', async () => {
    const sessionRepository = {
      findOne: vi.fn().mockResolvedValue({
        id: '550e8400-e29b-41d4-a716-446655440002',
        userId: '550e8400-e29b-41d4-a716-446655440001',
      }),
    };
    const dataSource = {
      getRepository: vi.fn().mockReturnValue(sessionRepository),
    };
    const config = {
      getOrThrow: vi.fn().mockReturnValue('test-secret'),
    };
    const strategy = new JwtStrategy(config as any, dataSource as any);

    await expect(strategy.validate({
      sub: '550e8400-e29b-41d4-a716-446655440001',
      sid: '550e8400-e29b-41d4-a716-446655440002',
      iat: 1,
      exp: 9999999999,
    })).resolves.toEqual({
      userId: '550e8400-e29b-41d4-a716-446655440001',
      sessionId: '550e8400-e29b-41d4-a716-446655440002',
    });
  });

  it('rejeita payload inválido', async () => {
    const strategy = new JwtStrategy(
      { getOrThrow: vi.fn().mockReturnValue('test-secret') } as any,
      { getRepository: vi.fn() } as any,
    );

    await expect(strategy.validate({ sub: 'invalid', sid: 'invalid', iat: 1, exp: 1 }))
      .rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('rejeita quando a sessão não existe ou está revogada', async () => {
    const repository = { findOne: vi.fn().mockResolvedValue(null) };
    const strategy = new JwtStrategy(
      { getOrThrow: vi.fn().mockReturnValue('test-secret') } as any,
      { getRepository: vi.fn().mockReturnValue(repository) } as any,
    );

    await expect(strategy.validate({
      sub: '550e8400-e29b-41d4-a716-446655440001',
      sid: '550e8400-e29b-41d4-a716-446655440002',
      iat: 1,
      exp: 9999999999,
    })).rejects.toThrow('Sessão inválida ou expirada');
  });
});
