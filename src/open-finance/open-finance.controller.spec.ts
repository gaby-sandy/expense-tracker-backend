import { Test, TestingModule } from '@nestjs/testing';
import { OpenFinanceController } from './open-finance.controller.js';

describe('OpenFinanceController', () => {
  let controller: OpenFinanceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OpenFinanceController],
    }).compile();

    controller = module.get<OpenFinanceController>(OpenFinanceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
