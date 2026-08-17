import { PartialType } from '@nestjs/swagger';
import { CreateAgenciaDto } from './create-agencia.dto';

/**
 * DTO de actualización: hereda todas las validaciones de CreateAgenciaDto
 * pero con todos los campos opcionales (PartialType).
 */
export class UpdateAgenciaDto extends PartialType(CreateAgenciaDto) {}
