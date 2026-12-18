import { Injectable } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Card } from './entites/card.entity.js';

import { CreateCardDto } from './dto/create-card.dto.js';
import { CardResponseDto } from './dto/card-response.dto.js';

@Injectable()
export class CardsService {

  constructor(
    @InjectRepository(Card)
    private readonly repository: Repository<Card>,
  ) {}

  async create(
  userId: string,
  dto: CreateCardDto,
): Promise<CardResponseDto> {

  const card = this.repository.create({
    name: dto.name,
    lastFour: dto.lastFour,
    brand: dto.brand,
    creditLimit: dto.creditLimit,
    userId,
  });

  const savedCard = await this.repository.save(card);

  return CardResponseDto.fromEntity(savedCard);
}

async findAll(
  userId: string,
): Promise<CardResponseDto[]> {

  const cards = await this.repository.find({
    where: { userId },
    order: { createdAt: 'DESC' },
  });

  return cards.map((card) =>
    CardResponseDto.fromEntity(card)
  );
}}