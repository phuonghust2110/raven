import { PartialType } from '@nestjs/mapped-types';
import { CreateIocDto } from './create-ioc.dto';

export class UpdateIocDto extends PartialType(CreateIocDto) {}
