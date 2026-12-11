import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Expense } from './entities/expense.entity.js';

import { CreateExpenseDto } from './dto/create-expense.dto.js';

import { ExpenseResponseDto } from './dto/expense.response.dto.js';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly repository: Repository<Expense>,
  ) {}

  async create(
    dto: CreateExpenseDto,
  ): Promise<ExpenseResponseDto> {
    const expense = this.repository.create({
      title: dto.title,
      amount: dto.amount,
      category: dto.category,
      date: dto.date,
    });

    const savedExpense =
      await this.repository.save(expense);

    return ExpenseResponseDto.fromEntity(
      savedExpense,
    );
  }

  async findAll(): Promise<ExpenseResponseDto[]> {
    const expenses = await this.repository.find({
      order: {
        date: 'DESC',
        createdAt: 'DESC',
        id: 'ASC',
      },
    });

    return expenses.map((expense) =>
      ExpenseResponseDto.fromEntity(expense),
    );
  }
}