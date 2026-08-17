import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { AgenciaService } from './agencia.service';
import { CreateAgenciaDto } from './dto/create-agencia.dto';
import { UpdateAgenciaDto } from './dto/update-agencia.dto';

@ApiTags('Agencias')
@ApiBadRequestResponse({ description: 'Datos de entrada inválidos (400)' })
@Controller('agencias')
export class AgenciaController {
  constructor(private readonly agenciaService: AgenciaService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una agencia' })
  @ApiCreatedResponse({ description: 'Agencia creada correctamente (201)' })
  @ApiConflictResponse({ description: 'El nombre de la agencia ya existe (409)' })
  crear(@Body() dto: CreateAgenciaDto) {
    return this.agenciaService.crear(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todas las agencias' })
  @ApiOkResponse({ description: 'Lista de agencias (200)' })
  listar() {
    return this.agenciaService.listar();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una agencia por id' })
  @ApiOkResponse({ description: 'Agencia encontrada (200)' })
  @ApiNotFoundResponse({ description: 'La agencia no existe (404)' })
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.agenciaService.obtenerPorId(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una agencia' })
  @ApiOkResponse({ description: 'Agencia actualizada (200)' })
  @ApiNotFoundResponse({ description: 'La agencia no existe (404)' })
  @ApiConflictResponse({ description: 'El nombre de la agencia ya existe (409)' })
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAgenciaDto,
  ) {
    return this.agenciaService.actualizar(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una agencia (borrado lógico con deletedAt)' })
  @ApiOkResponse({ description: 'Agencia eliminada lógicamente (200)' })
  @ApiNotFoundResponse({ description: 'La agencia no existe (404)' })
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.agenciaService.eliminar(id);
  }
}
