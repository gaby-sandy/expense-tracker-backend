
import { Expense } from '../models/expense.model.js';
import { Category } from '../category.enum.js';

import { CreateExpenseDto } from '../dto/createExpenseDTO.dto.js';
import { UpdateExpenseDto } from '../dto/updateExpenseDTO.dto.js';
import {
  ExpenseResponseDto,
  ExpenseSummaryDto,
} from '../dto/expenseResponseDTO.dto.js';

export class ExpensesService {
  private readonly expenses: Expense[] = [];
  private nextId: number = 1;

  // CADASTRO ORIGINAL DA AULA 2

  public create(expense: Expense): Expense {
    const existingExpense = this.findById(expense.id);

    if (existingExpense) {
      throw new Error('Já existe uma despesa com esse ID');
    }

    this.expenses.push(expense);

    this.nextId = Math.max(
      this.nextId,
      expense.id + 1,
    );

    return expense;
  }

  // CADASTRO A PARTIR DE DTO

  public createFromDto(data: CreateExpenseDto): Expense {
    const expense = new Expense(
      this.generateId(),
      data.title,
      data.amount,
      data.category,
      this.parseDate(data.date),
    );

    return this.create(expense);
  }

  // CONSULTAS

  public findAll(): Expense[] {
    return [...this.expenses];
  }

  public findById(id: number): Expense | undefined {
    return this.expenses.find(
      (expense) => expense.id === id,
    );
  }

  public findByCategory(category: Category): Expense[] {
    return this.expenses.filter(
      (expense) => expense.category === category,
    );
  }

  public getTotal(): number {
    let total = 0;

    for (const expense of this.expenses) {
      total += expense.amount;
    }

    return total;
  }

  // RESPOSTAS PARA O FRONTEND

  public findAllAsDto(): ExpenseResponseDto[] {
    return this.expenses.map(
      (expense) => expense.toJSON(),
    );
  }

  public getSummaries(): ExpenseSummaryDto[] {
    return this.expenses.map((expense) => ({
      id: expense.id,
      title: expense.title,
      amount: expense.amount,
    }));
  }

  // ATUALIZAÇÃO ORIGINAL

  public updateExpenseAmount(
    id: number,
    newAmount: number,
  ): Expense {
    const expense = this.findById(id);

    if (!expense) {
      throw new Error('Despesa não encontrada');
    }

    expense.updateAmount(newAmount);

    return expense;
  }

  // ATUALIZAÇÃO PARCIAL POR DTO

  public update(
    id: number,
    data: UpdateExpenseDto,
  ): Expense {
    const expense = this.findById(id);

    if (!expense) {
      throw new Error('Despesa não encontrada');
    }

    const candidate = new Expense(
      expense.id,

      data.title !== undefined
        ? data.title
        : expense.title,

      data.amount !== undefined
        ? data.amount
        : expense.amount,

      data.category !== undefined
        ? data.category
        : expense.category,

      data.date !== undefined
        ? this.parseDate(data.date)
        : expense.date,
    );

    expense.updateTitle(candidate.title);
    expense.updateAmount(candidate.amount);
    expense.updateCategory(candidate.category);
    expense.updateDate(candidate.date);

    return expense;
  }

  // EXCLUSÃO

  public remove(id: number): boolean {
    const index = this.expenses.findIndex(
      (expense) => expense.id === id,
    );

    if (index === -1) {
      return false;
    }

    this.expenses.splice(index, 1);

    return true;
  }

  // MÉTODOS PRIVADOS

  private generateId(): number {
    return this.nextId++;
  }

  private parseDate(value: string): Date {
    if (
      typeof value !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
      throw new Error('Use a data no formato YYYY-MM-DD');
    }

    const date = new Date(`${value}T00:00:00.000Z`);

    if (
      Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value
    ) {
      throw new Error('Data inválida');
    }

    return date;
  }
}
