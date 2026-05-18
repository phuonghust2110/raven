import { Test, TestingModule } from '@nestjs/testing';
import { IocController } from './ioc.controller';
import { IocService } from './ioc.service';

describe('IocController', () => {
  let controller: IocController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [IocController],
      providers: [IocService],
    }).compile();

    controller = module.get<IocController>(IocController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
