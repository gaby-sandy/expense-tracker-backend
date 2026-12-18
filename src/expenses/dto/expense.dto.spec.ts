import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateExpenseDto } from './create-expense.dto.js';
import { UpdateExpenseDto } from './update-expensa.dto.js';
import { Category } from '../enums/category.enum.js';

describe('Expense DTOs', () => {
  it('valida uma despesa válida', async () => {
    const dto = plainToInstance(CreateExpenseDto, {
      title: 'Mercado',
      amount: '123.45',
      category: Category.FOOD,
      date: '2026-12-11',
    });

    expect(await validate(dto)).toHaveLength(0);
  });

  it('rejeita valor com formato inválido', async () => {
    const dto = plainToInstance(CreateExpenseDto, {
      title: 'Mercado',
      amount: '0.00',
      category: Category.FOOD,
      date: '2026-12-11',
    });

    expect(await validate(dto)).not.toHaveLength(0);
  });

  it('permite atualização parcial', async () => {
    const dto = plainToInstance(UpdateExpenseDto, { amount: '20.50' });

    expect(await validate(dto)).toHaveLength(0);
  });
});
