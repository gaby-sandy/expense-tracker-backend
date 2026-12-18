import { ConflictException } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';
import { UsersService } from './users.service.js';

describe('UsersService', () => {
  let repository: any;
  let service: UsersService;

  beforeEach(() => {
    repository = {
      create: vi.fn(), save: vi.fn(), findOneBy: vi.fn(), createQueryBuilder: vi.fn(),
    };
    service = new UsersService(repository);
  });

  it('cria e salva um usuário', async () => {
    const data = { name: 'Maria', email: 'maria@example.com', passwordHash: 'hash' };
    repository.create.mockReturnValue(data);
    repository.save.mockResolvedValue({ id: '1', ...data });

    await expect(service.create(data)).resolves.toEqual({ id: '1', ...data });
  });

  it('converte conflito único em ConflictException', async () => {
    repository.create.mockReturnValue({});
    repository.save.mockRejectedValue(new QueryFailedError('insert', [], { code: '23505' }));

    await expect(service.create({ name: 'Maria', email: 'maria@example.com', passwordHash: 'hash' }))
      .rejects.toBeInstanceOf(ConflictException);
  });

  it('busca usuário por id', async () => {
    repository.findOneBy.mockResolvedValue({ id: '1' });
    await expect(service.findById('1')).resolves.toEqual({ id: '1' });
  });

  it('busca usuário por email incluindo passwordHash', async () => {
    const getOne = vi.fn().mockResolvedValue({ id: '1' });
    const where = vi.fn().mockReturnValue({ getOne });
    const addSelect = vi.fn().mockReturnValue({ where });
    repository.createQueryBuilder.mockReturnValue({ addSelect });

    await expect(service.findByEmailWithPassword('maria@example.com')).resolves.toEqual({ id: '1' });
    expect(addSelect).toHaveBeenCalledWith('user.passwordHash');
  });
});
