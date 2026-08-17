import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { EstadoPaquete } from '../../../common/enums/estado-paquete.enum';

export class CreateSeguimientoDto {
  @ApiProperty({ example: 1, description: 'Id del paquete que se está rastreando (FK -> paquetes)' })
  @IsInt({ message: 'paqueteId debe ser un número entero' })
  @Min(1, { message: 'paqueteId debe ser al menos 1' })
  paqueteId: number;

  @ApiPropertyOptional({ example: 2, description: 'Id de la agencia donde está ahora el paquete (FK)' })
  @IsOptional()
  @IsInt({ message: 'agenciaId debe ser un número entero' })
  @Min(1, { message: 'agenciaId debe ser al menos 1' })
  agenciaId?: number;

  @ApiPropertyOptional({ example: 1, description: 'Id del repartidor que lo lleva (FK)' })
  @IsOptional()
  @IsInt({ message: 'repartidorId debe ser un número entero' })
  @Min(1, { message: 'repartidorId debe ser al menos 1' })
  repartidorId?: number;

  @ApiProperty({
    enum: EstadoPaquete,
    example: EstadoPaquete.EN_TRANSITO,
    description: 'Nuevo estado del paquete en este punto del recorrido',
  })
  @IsEnum(EstadoPaquete, { message: 'estado no es un valor válido' })
  estado: EstadoPaquete;

  @ApiPropertyOptional({
    example: 'El paquete salió de la agencia de origen',
    description: 'Descripción del movimiento',
  })
  @IsOptional()
  @IsString({ message: 'descripcion debe ser texto' })
  @MaxLength(255, { message: 'descripcion no puede superar 255 caracteres' })
  descripcion?: string;
}
