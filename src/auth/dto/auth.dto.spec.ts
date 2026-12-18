import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { LoginDto } from './login.dto.js';
import { RegisterDto } from './register.dto.js';

describe('Auth DTOs', () => {
  it('valida um registro válido', async () => {
    const dto = plainToInstance(RegisterDto, {
      name: ' Maria Silva ',
      email: ' MARIA@EXAMPLE.COM ',
      password: 'senha-segura-123',
    });

    expect(await validate(dto)).toHaveLength(0);
  });

  it('rejeita registro com senha curta', async () => {
    const dto = plainToInstance(RegisterDto, {
      name: 'Maria Silva',
      email: 'maria@example.com',
      password: 'curta',
    });

    expect(await validate(dto)).not.toHaveLength(0);
  });

  it('valida um login válido', async () => {
    const dto = plainToInstance(LoginDto, {
      email: ' maria@example.com ',
      password: 'senha-segura-123',
    });

    expect(await validate(dto)).toHaveLength(0);
  });

  it('rejeita login com email inválido', async () => {
    const dto = plainToInstance(LoginDto, {
      email: 'email-invalido',
      password: '123',
    });

    expect(await validate(dto)).not.toHaveLength(0);
  });
});
