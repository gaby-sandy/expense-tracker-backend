
import { PasswordService } from './password.service.js';

describe('PasswordService', () => {
  let service: PasswordService;

  beforeEach(() => {
    service = new PasswordService();
  });

  it('deve gerar um hash Argon2id', async () => {
    const password = 'SenhaFicticia123!';
    const hash = await service.hash(password);

    expect(hash).not.toBe(password);
    expect(hash.startsWith('$argon2id$')).toBe(true);
  });

  it('deve aceitar a senha correta', async () => {
    const password = 'SenhaFicticia123!';
    const hash = await service.hash(password);

    const result = await service.verify(password, hash);

    expect(result).toBe(true);
  });

  it('deve rejeitar uma senha incorreta', async () => {
    const hash = await service.hash('SenhaCorreta123!');

    const result = await service.verify(
      'SenhaIncorreta123!',
      hash,
    );

    expect(result).toBe(false);
  });

  it('deve gerar hashes diferentes para a mesma senha', async () => {
    const password = 'SenhaFicticia123!';

    const firstHash = await service.hash(password);
    const secondHash = await service.hash(password);

    expect(firstHash).not.toBe(secondHash);
    expect(await service.verify(password, firstHash)).toBe(true);
    expect(await service.verify(password, secondHash)).toBe(true);
  });
});
