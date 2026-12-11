import {
  Body,
  Controller,
  Get,
  Post,
} from '@nestjs/common';

import { ExpensesService } from './expenses.service.js';

import { CreateExpenseDto } from './dto/create-expense.dto.js';

import { ExpenseResponseDto } from './dto/expense.response.dto.js';

@Controller('expenses')
export class ExpensesController {
  constructor(
    private readonly expensesService: ExpensesService,
  ) {}

  @Get()
  async findAll(): Promise<ExpenseResponseDto[]> {
    return this.expensesService.findAll();
  }

  @Post()
  async create(
    @Body() dto: CreateExpenseDto,
  ): Promise<ExpenseResponseDto> {
    return this.expensesService.create(dto);
  }
}