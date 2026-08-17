import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { SeguimientoService } from './seguimiento.service';
import { CreateSeguimientoDto } from './dto/create-seguimiento.dto';
import { QuerySeguimientoDto } from './dto/query-seguimiento.dto';

@ApiTags('Seguimientos')
@ApiBadRequestResponse({ description: 'Datos de entrada inválidos (400)' })
@Controller('seguimientos')
export class SeguimientoController {
  constructor(private readonly seguimientoService: SeguimientoService) {}

  @Post()
  @ApiOperation({
    summary: 'Registrar un movimiento del paquete (actualiza su estado)',
  })
  @ApiCreatedResponse({ description: 'Seguimiento registrado correctamente (201)' })
  @ApiNotFoundResponse({ description: 'El paquete/agencia/repartidor no existe (404)' })
  crear(@Body() dto: CreateSeguimientoDto) {
    return this.seguimientoService.crear(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar el historial de movimientos (opcional: ?paqueteId=)' })
  @ApiOkResponse({ description: 'Historial de seguimientos (200)' })
  listar(@Query() filtros: QuerySeguimientoDto) {
    return this.seguimientoService.listar(filtros);
  }
}
