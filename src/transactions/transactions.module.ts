import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service.js';

@Module({
  providers: [TransactionsService]
})
export class TransactionsModule {}
