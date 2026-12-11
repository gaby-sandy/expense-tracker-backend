
import { Category } from '../category.enum.js';

export interface ExpenseResponseDto {
  id: number;
  title: string;
  amount: number;
  category: Category;
  date: string;
}

export type ExpenseSummaryDto = Pick<
  ExpenseResponseDto,
  'id' | 'title' | 'amount'
>;
