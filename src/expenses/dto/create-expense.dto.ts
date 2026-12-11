import {
  IsString,
  IsNotEmpty,
  MaxLength,
  IsEnum,
  IsDateString,
  Matches,
} from 'class-validator';

import { Transform } from 'class-transformer';

import { Category } from '../enums/category.enum.js';

export class CreateExpenseDto {
  @Transform(({ value }) =>
    typeof value === 'string'
      ? value.trim()
      : value,
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  title!: string;

  @IsString()
  @Matches(
    /^(?!0\.00$)(?:0|[1-9]\d{0,9})\.\d{2}$/,
    {
      message:
        'amount deve ser positivo e possuir duas casas decimais',
    },
  )
  amount!: string;

  @IsEnum(Category)
  category!: Category;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  date!: string;
}