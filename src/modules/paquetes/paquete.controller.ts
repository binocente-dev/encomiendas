import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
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
import { PaqueteService } from './paquete.service';
import { CreatePaqueteDto } from './dto/create-paquete.dto';
import { UpdatePaqueteDto } from './dto/update-paquete.dto';
import { QueryPaqueteDto } from './dto/query-paquete.dto';

@ApiTags('Paquetes')
@ApiBadRequestResponse({ description: 'Datos de entrada inválidos (400)' })
@Controller('paquetes')
export class PaqueteController {
  constructor(private readonly paqueteService: PaqueteService) {}

  @Post()
  @ApiOperation({
    summary: 'Crear un paquete (envía ids de agencias, cliente y tarifa; el costo se calcula solo)',
  })
  @ApiCreatedResponse({ description: 'Paquete creado correctamente (201)' })
  @ApiNotFoundResponse({ description: 'Alguna FK enviada no existe (404)' })
  @ApiConflictResponse({ description: 'El código ya existe (409)' })
  crear(@Body() dto: CreatePaqueteDto) {
    return this.paqueteService.crear(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar paquetes con filtros por query params y paginación (page, pageSize)' })
  @ApiOkResponse({ description: 'Lista paginada de paquetes con sus relaciones (200)' })
  listar(@Query() filtros: QueryPaqueteDto) {
    return this.paqueteService.listar(filtros);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un paquete por id con sus relaciones' })
  @ApiOkResponse({ description: 'Paquete encontrado (200)' })
  @ApiNotFoundResponse({ description: 'El paquete no existe (404)' })
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.paqueteService.obtenerPorId(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un paquete' })
  @ApiOkResponse({ description: 'Paquete actualizado (200)' })
  @ApiNotFoundResponse({ description: 'El paquete no existe (404)' })
  @ApiConflictResponse({ description: 'El código ya existe (409)' })
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePaqueteDto,
  ) {
    return this.paqueteService.actualizar(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un paquete (borrado lógico con deletedAt)' })
  @ApiOkResponse({ description: 'Paquete eliminado lógicamente (200)' })
  @ApiNotFoundResponse({ description: 'El paquete no existe (404)' })
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.paqueteService.eliminar(id);
  }
}
