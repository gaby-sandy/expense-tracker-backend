import {
  IsString,
  IsNotEmpty,
  MaxLength,
  Matches,
} from 'class-validator';

import { Transform } from 'class-transformer';

export class CreateCardDto {

  @Transform(({ value }) =>
    typeof value === 'string'
      ? value.trim()
      : value
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name!: string;

  @IsString()
  @Matches(/^\d{4}$/)
  lastFour!: string;

  @Transform(({ value }) =>
    typeof value === 'string'
      ? value.trim()
      : value
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  brand!: string;

  @IsString()
  @Matches(/^(?:0|[1-9]\d{0,9})\.\d{2}$/)
  creditLimit!: string;
}