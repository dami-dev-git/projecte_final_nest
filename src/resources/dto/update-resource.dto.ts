import { PartialType } from '@nestjs/mapped-types';
import { CreateResourceDto } from './create-resource.dto';
import { IsEnum, IsOptional } from 'class-validator';
import type { ResourceStatus } from '../resources.model';

export class UpdateResourceDto extends PartialType(CreateResourceDto) {
  @IsOptional()
  @IsEnum(['available', 'assigned'])
  status?: ResourceStatus;
}
