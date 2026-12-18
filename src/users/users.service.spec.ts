import { UsersService } from './users.service.js';

describe('UsersService', () => {
  it('deve ser instanciável com o repositório', () => {
    const service = new UsersService({} as any);

    expect(service).toBeInstanceOf(UsersService);
  });
});
