import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateRepartidorDto {
  @ApiProperty({ example: 1, description: 'Id de la agencia a la que pertenece (FK)' })
  @IsInt({ message: 'agenciaId debe ser un número entero' })
  @Min(1, { message: 'agenciaId debe ser al menos 1' })
  agenciaId: number;

  @ApiProperty({ example: 'Carlos Rojas', description: 'Nombre del repartidor' })
  @IsString({ message: 'nombre debe ser texto' })
  @IsNotEmpty({ message: 'nombre es obligatorio' })
  @MaxLength(150, { message: 'nombre no puede superar 150 caracteres' })
  nombre: string;

  @ApiProperty({ example: 'DNI 76543210', description: 'Documento único del repartidor' })
  @IsString({ message: 'documento debe ser texto' })
  @IsNotEmpty({ message: 'documento es obligatorio' })
  @MaxLength(20, { message: 'documento no puede superar 20 caracteres' })
  documento: string;

  @ApiPropertyOptional({ example: '999888777', description: 'Teléfono del repartidor' })
  @IsOptional()
  @IsString({ message: 'telefono debe ser texto' })
  @MaxLength(20, { message: 'telefono no puede superar 20 caracteres' })
  telefono?: string;
}
