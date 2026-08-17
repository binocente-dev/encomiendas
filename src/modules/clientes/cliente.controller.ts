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
import { ClienteService } from './cliente.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@ApiTags('Clientes')
@ApiBadRequestResponse({ description: 'Datos de entrada inválidos (400)' })
@Controller('clientes')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  @Post()
  @ApiOperation({ summary: 'Crear un cliente' })
  @ApiCreatedResponse({ description: 'Cliente creado correctamente (201)' })
  @ApiConflictResponse({ description: 'El documento ya está registrado (409)' })
  crear(@Body() dto: CreateClienteDto) {
    return this.clienteService.crear(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos los clientes' })
  @ApiOkResponse({ description: 'Lista de clientes (200)' })
  listar() {
    return this.clienteService.listar();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener un cliente por id' })
  @ApiOkResponse({ description: 'Cliente encontrado (200)' })
  @ApiNotFoundResponse({ description: 'El cliente no existe (404)' })
  obtener(@Param('id', ParseIntPipe) id: number) {
    return this.clienteService.obtenerPorId(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar un cliente' })
  @ApiOkResponse({ description: 'Cliente actualizado (200)' })
  @ApiNotFoundResponse({ description: 'El cliente no existe (404)' })
  @ApiConflictResponse({ description: 'El documento ya está registrado (409)' })
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateClienteDto,
  ) {
    return this.clienteService.actualizar(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar un cliente (borrado lógico con deletedAt)' })
  @ApiOkResponse({ description: 'Cliente eliminado lógicamente (200)' })
  @ApiNotFoundResponse({ description: 'El cliente no existe (404)' })
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.clienteService.eliminar(id);
  }
}
