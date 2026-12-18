
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Check,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';

import type { Relation } from 'typeorm';

import { Category } from '../enums/category.enum.js';
import { User } from '../../users/entities/user.entity.js';

@Entity('expenses')
@Check(
  'CHK_expenses_amount_positive',
  '"amount" > 0',
)
@Index('IDX_expenses_user_date', ['userId', 'date'])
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

  @Column({
    name: 'user_id',
    type: 'uuid',
    nullable: true,
  })
  userId!: string | null;

  @ManyToOne(
    () => User,
    (user) => user.expenses,
    {
      nullable: true,
      onDelete: 'RESTRICT',
    },
  )
  @JoinColumn({
    name: 'user_id',
  })
  user!: Relation<User> | null;

  @CreateDateColumn({
    type: 'timestamptz',
  })
  createdAt!: Date;

  @UpdateDateColumn({
    type: 'timestamptz',
  })
  updatedAt!: Date;
}
