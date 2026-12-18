import { Category } from './enums/category.enum.js';
import { ExpenseResponseDto } from './dto/expense.response.dto.js';
import { ExpensesService } from './expenses.service.js';

describe('ExpensesService', () => {
  let service: ExpensesService;
  let repository: any;

  beforeEach(() => {
    repository = {
      create: vi.fn(),
      save: vi.fn(),
      find: vi.fn(),
    };
    service = new ExpensesService(repository);
  });

  it('cria uma despesa e retorna seu DTO', async () => {
    const dto = {
      title: 'Mercado',
      amount: '123.45',
      category: Category.FOOD,
      date: '2026-12-11',
    };
    const entity = {
      id: 'expense-1',
      ...dto,
      createdAt: new Date('2026-12-11T10:00:00.000Z'),
      updatedAt: new Date('2026-12-11T10:00:00.000Z'),
    };
    repository.create.mockReturnValue(entity);
    repository.save.mockResolvedValue(entity);

    await expect(service.create(dto)).resolves.toEqual(
      ExpenseResponseDto.fromEntity(entity),
    );
    expect(repository.create).toHaveBeenCalledWith(dto);
    expect(repository.save).toHaveBeenCalledWith(entity);
  });

  it('lista despesas ordenadas e converte todas em DTO', async () => {
    const entity = {
      id: 'expense-1',
      title: 'Mercado',
      amount: '123.45',
      category: Category.FOOD,
      date: '2026-12-11',
      createdAt: new Date('2026-12-11T10:00:00.000Z'),
      updatedAt: new Date('2026-12-11T10:00:00.000Z'),
    };
    repository.find.mockResolvedValue([entity]);

    await expect(service.findAll()).resolves.toEqual([
      ExpenseResponseDto.fromEntity(entity),
    ]);
    expect(repository.find).toHaveBeenCalledWith({
      order: { date: 'DESC', createdAt: 'DESC', id: 'ASC' },
    });
  });
});
