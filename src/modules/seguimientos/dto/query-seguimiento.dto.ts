import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, Min } from 'class-validator';

export class QuerySeguimientoDto {
  @ApiPropertyOptional({
    example: 1,
    description: 'Filtrar el historial por paquete',
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'paqueteId debe ser un número entero' })
  @Min(1, { message: 'paqueteId debe ser al menos 1' })
  paqueteId?: number;
}
