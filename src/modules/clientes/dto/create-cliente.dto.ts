import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateClienteDto {
  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre del cliente' })
  @IsString({ message: 'nombre debe ser texto' })
  @IsNotEmpty({ message: 'nombre es obligatorio' })
  @MaxLength(150, { message: 'nombre no puede superar 150 caracteres' })
  nombre: string;

  @ApiProperty({ example: 'DNI 71234567', description: 'Documento único del cliente' })
  @IsString({ message: 'documento debe ser texto' })
  @IsNotEmpty({ message: 'documento es obligatorio' })
  @MaxLength(20, { message: 'documento no puede superar 20 caracteres' })
  documento: string;

  @ApiPropertyOptional({ example: '987654321', description: 'Teléfono del cliente' })
  @IsOptional()
  @IsString({ message: 'telefono debe ser texto' })
  @MaxLength(20, { message: 'telefono no puede superar 20 caracteres' })
  telefono?: string;

  @ApiPropertyOptional({ example: 'juan@correo.com', description: 'Email del cliente' })
  @IsOptional()
  @IsEmail({}, { message: 'email no tiene un formato válido' })
  @MaxLength(150, { message: 'email no puede superar 150 caracteres' })
  email?: string;

  @ApiPropertyOptional({ example: 'Jr. Las Palmeras 123', description: 'Dirección del cliente' })
  @IsOptional()
  @IsString({ message: 'direccion debe ser texto' })
  @MaxLength(255, { message: 'direccion no puede superar 255 caracteres' })
  direccion?: string;
}
