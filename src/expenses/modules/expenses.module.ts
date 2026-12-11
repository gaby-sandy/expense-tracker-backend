import { Module } from '@nestjs/common';
import { ExpensesController } from '../controllers/expenses.controller.js';
import { ExpensesService } from '../services/expenses.service.js';

@Module({
  controllers: [ExpensesController],
  providers: [ExpensesService]
})
export class ExpensesModule {}
