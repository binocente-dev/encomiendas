import { Body, Controller, Get, Post } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { RepartidorService } from './repartidor.service';
import { CreateRepartidorDto } from './dto/create-repartidor.dto';

@ApiTags('Repartidores')
@ApiBadRequestResponse({ description: 'Datos de entrada inválidos (400)' })
@Controller('repartidores')
export class RepartidorController {
  constructor(private readonly repartidorService: RepartidorService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un repartidor (envía el agenciaId de su agencia)' })
  @ApiCreatedResponse({ description: 'Repartidor creado correctamente (201)' })
  @ApiNotFoundResponse({ description: 'La agencia enviada no existe (404)' })
  @ApiConflictResponse({ description: 'El documento ya está registrado (409)' })
  crear(@Body() dto: CreateRepartidorDto) {
    return this.repartidorService.crear(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los repartidores con su agencia' })
  @ApiOkResponse({ description: 'Lista de repartidores (200)' })
  listar() {
    return this.repartidorService.listar();
  }
}
