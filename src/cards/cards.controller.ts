import {
  Controller,
  Get,
  Post,
  Body,
} from '@nestjs/common';

import { CardsService } from './cards.service.js';
import { CreateCardDto } from './dto/create-card.dto.js';

import { CurrentUser } from
  '../auth/decorators/current-user.decorator.js';

import type { AuthenticatedUser } from
  '../auth/decorators/current-user.decorator.js';

@Controller('cards')
export class CardsController {

  constructor(
    private readonly cardsService: CardsService,
  ) {}

  @Post()
  create(
    @CurrentUser() user: AuthenticatedUser,
    @Body() dto: CreateCardDto,
  ) {
    return this.cardsService.create(
      user.userId,
      dto,
    );
  }

  @Get()
  findAll(
    @CurrentUser() user: AuthenticatedUser,
  ) {
    return this.cardsService.findAll(
      user.userId,
    );
  }
}