import { Module } from '@nestjs/common';
import { IocService } from './ioc.service';
import { IocController } from './ioc.controller';

@Module({
  controllers: [IocController],
  providers: [IocService],
})
export class IocModule {}
