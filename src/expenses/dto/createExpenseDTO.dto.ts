
import { ExpenseResponseDto } from './expenseResponseDTO.dto.js';

export type CreateExpenseDto = Omit<
  ExpenseResponseDto,
  'id'
>;
