import { IsEnum, IsOptional } from 'class-validator';

export class FindResourcesQueryDto {
  @IsOptional()
  @IsEnum(['available', 'assigned'])
  status?: string;

  @IsOptional()
  @IsEnum(['laptop', 'room', 'software', 'vehicle'])
  type?: string;
}
