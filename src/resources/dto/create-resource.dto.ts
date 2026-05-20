import { IsEnum, IsNotEmpty } from 'class-validator';
import type { ResourceType } from '../resources.model';

export class CreateResourceDto {
  @IsNotEmpty()
  name!: string;

  @IsEnum(['laptop', 'room', 'software', 'vehicle'])
  type!: ResourceType;

  @IsNotEmpty()
  location!: string;
}
