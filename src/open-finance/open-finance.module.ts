import { Module } from '@nestjs/common';
import { OpenFinanceService } from './open-finance.service.js';
import { OpenFinanceController } from './open-finance.controller.js';

@Module({
  providers: [OpenFinanceService],
  controllers: [OpenFinanceController]
})
export class OpenFinanceModule {}
