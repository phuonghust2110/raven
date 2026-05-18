import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { IocService } from './ioc.service';
import { CreateIocDto } from './dto/create-ioc.dto';
import { UpdateIocDto } from './dto/update-ioc.dto';

@Controller('ioc')
export class IocController {
  constructor(private readonly iocService: IocService) {}
}
