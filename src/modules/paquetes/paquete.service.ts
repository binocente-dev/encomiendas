import { Injectable, NotFoundException } from '@nestjs/common';
import {
  and,
  count,
  desc,
  eq,
  ilike,
  isNull,
  max,
} from 'drizzle-orm';
import { alias } from 'drizzle-orm/pg-core';
import { DrizzleService } from '../../drizzle/drizzle.service';
import { paquetes } from '../../drizzle/Schema/paquete';
import { agencias } from '../../drizzle/Schema/agencia';
import { clientes } from '../../drizzle/Schema/cliente';
import { repartidores } from '../../drizzle/Schema/repartidor';
import { tarifas } from '../../drizzle/Schema/tarifa';
import { manejarErrorDb } from '../../common/helpers/db-error.helper';
import { ResultadoPaginado } from '../../common/dto/paginacion.dto';
import { CreatePaqueteDto } from './dto/create-paquete.dto';
import { UpdatePaqueteDto } from './dto/update-paquete.dto';
import { QueryPaqueteDto } from './dto/query-paquete.dto';

/**
 * Alias para poder hacer dos joins a la misma tabla (agencias de origen y destino).
 */
const agenciaOrigen = alias(agencias, 'agencia_origen');
const agenciaDestino = alias(agencias, 'agencia_destino');

@Injectable()
export class PaqueteService {
  constructor(private readonly drizzle: DrizzleService) {}

  /**
   * Columnas del paquete con los nombres de las tablas relacionadas,
   * para que la relación se note en cada respuesta.
   */
  private readonly columnasConRelaciones = {
    id: paquetes.id,
    codigo: paquetes.codigo,
    descripcion: paquetes.descripcion,
    peso: paquetes.peso,
    estado: paquetes.estado,
    costo: paquetes.costo,
    agenciaOrigenId: paquetes.agenciaOrigenId,
    agenciaOrigenNombre: agenciaOrigen.nombre,
    agenciaDestinoId: paquetes.agenciaDestinoId,
    agenciaDestinoNombre: agenciaDestino.nombre,
    clienteRemitenteId: paquetes.clienteRemitenteId,
    clienteRemitenteNombre: clientes.nombre,
    repartidorId: paquetes.repartidorId,
    repartidorNombre: repartidores.nombre,
    tarifaId: paquetes.tarifaId,
    tarifaNombre: tarifas.nombre,
    createdAt: paquetes.createdAt,
    updatedAt: paquetes.updatedAt,
  };

  /**
   * Crea un paquete. Valida que existan las FKs enviadas (404 si no),
   * calcula el costo según la tarifa (tamaño) y genera el código automáticamente.
   */
  async crear(dto: CreatePaqueteDto) {
    await this.validarFks(dto);

    const [tarifa] = await this.drizzle.db
      .select()
      .from(tarifas)
      .where(eq(tarifas.id, dto.tarifaId));

    const costo = Math.round(tarifa.precioBase * dto.peso * 100) / 100;
    const codigo = await this.generarCodigo();

    try {
      const [paquete] = await this.drizzle.db
        .insert(paquetes)
        .values({ ...dto, codigo, costo })
        .returning();
      return paquete;
    } catch (error) {
      manejarErrorDb(error);
    }
  }

  /**
   * Lista paquetes con filtros por query params y paginación (page, pageSize).
   */
  async listar(filtros: QueryPaqueteDto): Promise<ResultadoPaginado<unknown>> {
    const page = filtros.page ?? 1;
    const pageSize = filtros.pageSize ?? 10;

    const where = and(
      isNull(paquetes.deletedAt),
      filtros.codigo ? ilike(paquetes.codigo, `%${filtros.codigo}%`) : undefined,
      filtros.estado ? eq(paquetes.estado, filtros.estado) : undefined,
      filtros.agenciaDestinoId
        ? eq(paquetes.agenciaDestinoId, filtros.agenciaDestinoId)
        : undefined,
      filtros.clienteRemitenteId
        ? eq(paquetes.clienteRemitenteId, filtros.clienteRemitenteId)
        : undefined,
      filtros.tarifaId ? eq(paquetes.tarifaId, filtros.tarifaId) : undefined,
    );

    const [{ total }] = await this.drizzle.db
      .select({ total: count() })
      .from(paquetes)
      .where(where);

    const data = await this.drizzle.db
      .select(this.columnasConRelaciones)
      .from(paquetes)
      .leftJoin(agenciaOrigen, eq(paquetes.agenciaOrigenId, agenciaOrigen.id))
      .leftJoin(agenciaDestino, eq(paquetes.agenciaDestinoId, agenciaDestino.id))
      .leftJoin(clientes, eq(paquetes.clienteRemitenteId, clientes.id))
      .leftJoin(repartidores, eq(paquetes.repartidorId, repartidores.id))
      .leftJoin(tarifas, eq(paquetes.tarifaId, tarifas.id))
      .where(where)
      .orderBy(desc(paquetes.id))
      .limit(pageSize)
      .offset((page - 1) * pageSize);

    return {
      data,
      meta: {
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
    };
  }

  /** Obtiene un paquete con sus relaciones. Si no existe -> 404. */
  async obtenerPorId(id: number) {
    const [paquete] = await this.drizzle.db
      .select(this.columnasConRelaciones)
      .from(paquetes)
      .leftJoin(agenciaOrigen, eq(paquetes.agenciaOrigenId, agenciaOrigen.id))
      .leftJoin(agenciaDestino, eq(paquetes.agenciaDestinoId, agenciaDestino.id))
      .leftJoin(clientes, eq(paquetes.clienteRemitenteId, clientes.id))
      .leftJoin(repartidores, eq(paquetes.repartidorId, repartidores.id))
      .leftJoin(tarifas, eq(paquetes.tarifaId, tarifas.id))
      .where(and(eq(paquetes.id, id), isNull(paquetes.deletedAt)));

    if (!paquete) {
      throw new NotFoundException(`El paquete con id ${id} no existe`);
    }
    return paquete;
  }

  /** Actualiza un paquete. Si no existe -> 404. Recalcula el costo si cambia tarifa o peso. */
  async actualizar(id: number, dto: UpdatePaqueteDto) {
    const actual = await this.obtenerPorId(id);

    if (
      dto.agenciaOrigenId !== undefined ||
      dto.agenciaDestinoId !== undefined ||
      dto.clienteRemitenteId !== undefined ||
      dto.repartidorId !== undefined ||
      dto.tarifaId !== undefined
    ) {
      await this.validarFks(dto);
    }

    let costo = actual.costo;
    if (dto.tarifaId !== undefined || dto.peso !== undefined) {
      const tarifaId = dto.tarifaId ?? actual.tarifaId;
      const peso = dto.peso ?? actual.peso;
      const [tarifa] = await this.drizzle.db
        .select()
        .from(tarifas)
        .where(eq(tarifas.id, tarifaId));
      costo = Math.round(tarifa.precioBase * peso * 100) / 100;
    }

    try {
      const [paquete] = await this.drizzle.db
        .update(paquetes)
        .set({ ...dto, costo, updatedAt: new Date() })
        .where(eq(paquetes.id, id))
        .returning();
      return paquete;
    } catch (error) {
      manejarErrorDb(error);
    }
  }

  /** Borrado lógico: setea deletedAt, el registro deja de devolverse pero sigue en la BD. */
  async eliminar(id: number) {
    await this.obtenerPorId(id);
    const [paquete] = await this.drizzle.db
      .update(paquetes)
      .set({ deletedAt: new Date(), updatedAt: new Date() })
      .where(eq(paquetes.id, id))
      .returning();
    return paquete;
  }

  /** Genera el código correlativo: ENC-0001, ENC-0002, ... */
  private async generarCodigo(): Promise<string> {
    const [{ maxId }] = await this.drizzle.db
      .select({ maxId: max(paquetes.id) })
      .from(paquetes);
    return `ENC-${String((maxId ?? 0) + 1).padStart(4, '0')}`;
  }

  /**
   * Valida que existan los registros referenciados por las FKs del DTO.
   * Si alguna no existe -> 404.
   */
  private async validarFks(dto: {
    agenciaOrigenId?: number;
    agenciaDestinoId?: number;
    clienteRemitenteId?: number;
    repartidorId?: number;
    tarifaId?: number;
  }): Promise<void> {
    const inexistentes: string[] = [];

    if (dto.agenciaOrigenId !== undefined) {
      const [a] = await this.drizzle.db
        .select({ id: agencias.id })
        .from(agencias)
        .where(eq(agencias.id, dto.agenciaOrigenId));
      if (!a) inexistentes.push(`agencia de origen ${dto.agenciaOrigenId}`);
    }

    if (dto.agenciaDestinoId !== undefined) {
      const [a] = await this.drizzle.db
        .select({ id: agencias.id })
        .from(agencias)
        .where(eq(agencias.id, dto.agenciaDestinoId));
      if (!a) inexistentes.push(`agencia de destino ${dto.agenciaDestinoId}`);
    }

    if (dto.clienteRemitenteId !== undefined) {
      const [c] = await this.drizzle.db
        .select({ id: clientes.id })
        .from(clientes)
        .where(eq(clientes.id, dto.clienteRemitenteId));
      if (!c) inexistentes.push(`cliente remitente ${dto.clienteRemitenteId}`);
    }

    if (dto.repartidorId !== undefined) {
      const [r] = await this.drizzle.db
        .select({ id: repartidores.id })
        .from(repartidores)
        .where(eq(repartidores.id, dto.repartidorId));
      if (!r) inexistentes.push(`repartidor ${dto.repartidorId}`);
    }

    if (dto.tarifaId !== undefined) {
      const [t] = await this.drizzle.db
        .select({ id: tarifas.id })
        .from(tarifas)
        .where(eq(tarifas.id, dto.tarifaId));
      if (!t) inexistentes.push(`tarifa ${dto.tarifaId}`);
    }

    if (inexistentes.length > 0) {
      throw new NotFoundException(
        `No existe(n) el/los registro(s) referenciado(s): ${inexistentes.join(', ')}`,
      );
    }
  }
}
