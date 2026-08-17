import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';
import { EstadoPaquete } from '../../../common/enums/estado-paquete.enum';

export class CreatePaqueteDto {
  @ApiProperty({ example: 'Caja de documentos', description: 'Descripción del contenido' })
  @IsString({ message: 'descripcion debe ser texto' })
  @IsNotEmpty({ message: 'descripcion es obligatorio' })
  @MaxLength(255, { message: 'descripcion no puede superar 255 caracteres' })
  descripcion: string;

  @ApiProperty({ example: 2.5, description: 'Peso del paquete en kg' })
  @IsNumber({}, { message: 'peso debe ser un número' })
  @Min(0.01, { message: 'peso debe ser mayor a 0' })
  peso: number;

  @ApiProperty({ example: 1, description: 'Id de la agencia de origen (FK -> agencias)' })
  @IsInt({ message: 'agenciaOrigenId debe ser un número entero' })
  @Min(1, { message: 'agenciaOrigenId debe ser al menos 1' })
  agenciaOrigenId: number;

  @ApiProperty({ example: 2, description: 'Id de la agencia de destino (FK -> agencias)' })
  @IsInt({ message: 'agenciaDestinoId debe ser un número entero' })
  @Min(1, { message: 'agenciaDestinoId debe ser al menos 1' })
  agenciaDestinoId: number;

  @ApiProperty({ example: 1, description: 'Id del cliente remitente (FK -> clientes)' })
  @IsInt({ message: 'clienteRemitenteId debe ser un número entero' })
  @Min(1, { message: 'clienteRemitenteId debe ser al menos 1' })
  clienteRemitenteId: number;

  @ApiProperty({ example: 1, description: 'Id de la tarifa según tamaño (FK -> tarifas)' })
  @IsInt({ message: 'tarifaId debe ser un número entero' })
  @Min(1, { message: 'tarifaId debe ser al menos 1' })
  tarifaId: number;

  @ApiPropertyOptional({ example: 1, description: 'Id del repartidor asignado (FK -> repartidores, opcional)' })
  @IsOptional()
  @IsInt({ message: 'repartidorId debe ser un número entero' })
  @Min(1, { message: 'repartidorId debe ser al menos 1' })
  repartidorId?: number;

  @ApiPropertyOptional({
    enum: EstadoPaquete,
    default: EstadoPaquete.REGISTRADO,
    description: 'Estado inicial del paquete',
  })
  @IsOptional()
  @IsEnum(EstadoPaquete, { message: 'estado no es un valor válido' })
  estado?: EstadoPaquete;
}
