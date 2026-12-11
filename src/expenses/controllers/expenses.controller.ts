import { Controller, Get } from '@nestjs/common';
import { ExpensesService } from '../services/expenses.service.js';

@Controller('expenses')
export class ExpensesController {
  constructor(
    private readonly expensesService: ExpensesService,
  ) {}

  @Get()
  findAll() {
    return this.expensesService.findAll();
  }

  @Get('total')
  getTotalExpenses() {
    return this.expensesService.getTotalExpenses();
  }
}