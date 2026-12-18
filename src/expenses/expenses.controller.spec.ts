import { ExpensesController } from './expenses.controller.js';

describe('ExpensesController', () => {
  let controller: ExpensesController;
  let service: any;

  beforeEach(() => {
    service = { findAll: vi.fn(), create: vi.fn() };
    controller = new ExpensesController(service);
  });

  it('lista todas as despesas', async () => {
    service.findAll.mockResolvedValue([]);

    await expect(controller.findAll()).resolves.toEqual([]);
    expect(service.findAll).toHaveBeenCalledOnce();
  });

  it('cria uma despesa delegando ao serviço', async () => {
    const dto = {
      title: 'Mercado',
      amount: '123.45',
      category: 'food',
      date: '2026-12-11',
    } as any;
    const result = { id: 'expense-1', ...dto };
    service.create.mockResolvedValue(result);

    await expect(controller.create(dto)).resolves.toEqual(result);
    expect(service.create).toHaveBeenCalledWith(dto);
  });
});
