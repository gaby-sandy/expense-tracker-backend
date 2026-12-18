import { Card } from '../entites/card.entity.js';

export class CardResponseDto {

  id!: string;

  name!: string;

  lastFour!: string;

  brand!: string;

  creditLimit!: string;

  createdAt!: Date;

  static fromEntity(card: Card): CardResponseDto {

    const response = new CardResponseDto();

    response.id = card.id;
    response.name = card.name;
    response.lastFour = card.lastFour;
    response.brand = card.brand;
    response.creditLimit = card.creditLimit;
    response.createdAt = card.createdAt;

    return response;
  }
}