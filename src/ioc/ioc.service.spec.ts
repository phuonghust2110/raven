import { Test, TestingModule } from '@nestjs/testing';
import { IocService } from './ioc.service';

describe('IocService', () => {
  let service: IocService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IocService],
    }).compile();

    service = module.get<IocService>(IocService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
