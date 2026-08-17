import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, MaxLength, Min } from 'class-validator';
import { PaginacionDto } from '../../../common/dto/paginacion.dto';
import { EstadoPaquete } from '../../../common/enums/estado-paquete.enum';

/**
 * Filtros del listado de paquetes + paginación (page, pageSize).
 * Todo llega por query params y se valida con class-validator.
 */
export class QueryPaqueteDto extends PaginacionDto {
  @ApiPropertyOptional({ example: 'ENC-0001', description: 'Buscar por código (coincidencia parcial)' })
  @IsOptional()
  @IsString({ message: 'codigo debe ser texto' })
  @MaxLength(20, { message: 'codigo no puede superar 20 caracteres' })
  codigo?: string;

  @ApiPropertyOptional({ enum: EstadoPaquete, description: 'Filtrar por estado' })
  @IsOptional()
  @IsEnum(EstadoPaquete, { message: 'estado no es un valor válido' })
  estado?: EstadoPaquete;

  @ApiPropertyOptional({ example: 2, description: 'Filtrar por agencia de destino' })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'agenciaDestinoId debe ser un número entero' })
  @Min(1, { message: 'agenciaDestinoId debe ser al menos 1' })
  agenciaDestinoId?: number;

  @ApiPropertyOptional({ example: 1, description: 'Filtrar por cliente remitente' })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'clienteRemitenteId debe ser un número entero' })
  @Min(1, { message: 'clienteRemitenteId debe ser al menos 1' })
  clienteRemitenteId?: number;

  @ApiPropertyOptional({ example: 1, description: 'Filtrar por tarifa (tamaño)' })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'tarifaId debe ser un número entero' })
  @Min(1, { message: 'tarifaId debe ser al menos 1' })
  tarifaId?: number;
}
