import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateAgenciaDto {
  @ApiProperty({ example: 'Agencia Lima Centro', description: 'Nombre único de la agencia' })
  @IsString({ message: 'nombre debe ser texto' })
  @IsNotEmpty({ message: 'nombre es obligatorio' })
  @MaxLength(100, { message: 'nombre no puede superar 100 caracteres' })
  nombre: string;

  @ApiProperty({ example: 'Av. Abancay 210', description: 'Dirección de la agencia' })
  @IsString({ message: 'direccion debe ser texto' })
  @IsNotEmpty({ message: 'direccion es obligatorio' })
  @MaxLength(255, { message: 'direccion no puede superar 255 caracteres' })
  direccion: string;

  @ApiProperty({ example: 'Lima', description: 'Ciudad donde se ubica la agencia' })
  @IsString({ message: 'ciudad debe ser texto' })
  @IsNotEmpty({ message: 'ciudad es obligatorio' })
  @MaxLength(100, { message: 'ciudad no puede superar 100 caracteres' })
  ciudad: string;

  @ApiPropertyOptional({ example: '01-2345678', description: 'Teléfono de la agencia' })
  @IsOptional()
  @IsString({ message: 'telefono debe ser texto' })
  @MaxLength(20, { message: 'telefono no puede superar 20 caracteres' })
  telefono?: string;
}
