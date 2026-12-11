import { Category } from '../enums/category.enum.js';
import { Expense } from '../entities/expense.entity.js';

export class ExpenseResponseDto {
  id!: string;
  title!: string;
  amount!: string;
  category!: Category;
  date!: string;
  createdAt!: string;
  updatedAt!: string;

  static fromEntity(
    expense: Expense,
  ): ExpenseResponseDto {
    return {
      id: expense.id,
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date,

      createdAt:
        expense.createdAt.toISOString(),

      updatedAt:
        expense.updatedAt.toISOString(),
    };
  }
}