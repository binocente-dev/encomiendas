import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { TarifaService } from './tarifa.service';
import { CreateTarifaDto } from './dto/create-tarifa.dto';

@ApiTags('Tarifas')
@ApiBadRequestResponse({ description: 'Datos de entrada inválidos (400)' })
@Controller('tarifas')
export class TarifaController {
  constructor(private readonly tarifaService: TarifaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una tarifa (tamaño)' })
  @ApiCreatedResponse({ description: 'Tarifa creada correctamente (201)' })
  @ApiConflictResponse({ description: 'El nombre de la tarifa ya existe (409)' })
  crear(@Body() dto: CreateTarifaDto) {
    return this.tarifaService.crear(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las tarifas' })
  @ApiOkResponse({ description: 'Lista de tarifas (200)' })
  listar() {
    return this.tarifaService.listar();
  }
}
