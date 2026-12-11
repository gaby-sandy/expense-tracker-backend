import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Check,
} from 'typeorm';

import { Category } from '../enums/category.enum.js';

@Entity('expenses')
@Check('CHK_expenses_amount_positive', '"amount" > 0')
export class Expense {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({
    type: 'varchar',
    length: 120,
  })
  title!: string;

  @Column({
    type: 'numeric',
    precision: 12,
    scale: 2,
  })
  amount!: string;

  @Column({
    type: 'enum',
    enum: Category,
    enumName: 'expense_category_enum',
  })
  category!: Category;

  @Column({
    type: 'date',
  })
  date!: string;

  @CreateDateColumn({
    type: 'timestamptz',
  })
  createdAt!: Date;

  @UpdateDateColumn({
    type: 'timestamptz',
  })
  updatedAt!: Date;
}