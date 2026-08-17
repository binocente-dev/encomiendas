import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateTarifaDto {
  @ApiProperty({ example: 'Pequeño', description: 'Nombre único del tamaño (Pequeño, Mediano, Grande)' })
  @IsString({ message: 'nombre debe ser texto' })
  @IsNotEmpty({ message: 'nombre es obligatorio' })
  @MaxLength(50, { message: 'nombre no puede superar 50 caracteres' })
  nombre: string;

  @ApiPropertyOptional({ example: 'Hasta 5 kg', description: 'Descripción de la tarifa' })
  @IsOptional()
  @IsString({ message: 'descripcion debe ser texto' })
  @MaxLength(255, { message: 'descripcion no puede superar 255 caracteres' })
  descripcion?: string;

  @ApiProperty({ example: 5.5, description: 'Precio base según el tamaño (soles)' })
  @IsNumber({}, { message: 'precioBase debe ser un número' })
  @Min(0.01, { message: 'precioBase debe ser mayor a 0' })
  precioBase: number;
}
