import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Card } from './entites/card.entity.js';
import { CardsService } from './cards.service.js';
import { CardsController } from './cards.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Card]),
  ],

  controllers: [
    CardsController,
  ],

  providers: [
    CardsService,
  ],

  exports: [
    CardsService,
  ],
})
export class CardsModule {}