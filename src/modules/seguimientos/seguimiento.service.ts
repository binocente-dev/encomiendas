import { Injectable, NotFoundException } from '@nestjs/common';
import { and, desc, eq, isNull } from 'drizzle-orm';
import { DrizzleService } from '../../drizzle/drizzle.service';
import { seguimientos } from '../../drizzle/Schema/seguimiento';
import { paquetes } from '../../drizzle/Schema/paquete';
import { agencias } from '../../drizzle/Schema/agencia';
import { repartidores } from '../../drizzle/Schema/repartidor';
import { CreateSeguimientoDto } from './dto/create-seguimiento.dto';
import { QuerySeguimientoDto } from './dto/query-seguimiento.dto';

@Injectable()
export class SeguimientoService {
  constructor(private readonly drizzle: DrizzleService) {}

  /**
   * Registra un movimiento del paquete (cambio de manos).
   * Valida que el paquete exista (404) y, al registrar, actualiza el estado del paquete.
   */
  async crear(dto: CreateSeguimientoDto) {
    const [paquete] = await this.drizzle.db
      .select()
      .from(paquetes)
      .where(and(eq(paquetes.id, dto.paqueteId), isNull(paquetes.deletedAt)));

    if (!paquete) {
      throw new NotFoundException(`El paquete con id ${dto.paqueteId} no existe`);
    }

    if (dto.agenciaId !== undefined) {
      const [agencia] = await this.drizzle.db
        .select({ id: agencias.id })
        .from(agencias)
        .where(eq(agencias.id, dto.agenciaId));
      if (!agencia) {
        throw new NotFoundException(`La agencia con id ${dto.agenciaId} no existe`);
      }
    }

    if (dto.repartidorId !== undefined) {
      const [repartidor] = await this.drizzle.db
        .select({ id: repartidores.id })
        .from(repartidores)
        .where(eq(repartidores.id, dto.repartidorId));
      if (!repartidor) {
        throw new NotFoundException(
          `El repartidor con id ${dto.repartidorId} no existe`,
        );
      }
    }

    const [seguimiento] = await this.drizzle.db
      .insert(seguimientos)
      .values(dto)
      .returning();

    // El paquete avanza de estado: se actualiza al estado registrado en el seguimiento.
    await this.drizzle.db
      .update(paquetes)
      .set({ estado: dto.estado, updatedAt: new Date() })
      .where(eq(paquetes.id, dto.paqueteId));

    return seguimiento;
  }

  /** Lista el historial de movimientos, opcionalmente filtrado por paquete. */
  async listar(filtros?: QuerySeguimientoDto) {
    return this.drizzle.db
      .select({
        id: seguimientos.id,
        paqueteId: seguimientos.paqueteId,
        paqueteCodigo: paquetes.codigo,
        agenciaId: seguimientos.agenciaId,
        agenciaNombre: agencias.nombre,
        repartidorId: seguimientos.repartidorId,
        repartidorNombre: repartidores.nombre,
        estado: seguimientos.estado,
        descripcion: seguimientos.descripcion,
        createdAt: seguimientos.createdAt,
      })
      .from(seguimientos)
      .leftJoin(paquetes, eq(seguimientos.paqueteId, paquetes.id))
      .leftJoin(agencias, eq(seguimientos.agenciaId, agencias.id))
      .leftJoin(repartidores, eq(seguimientos.repartidorId, repartidores.id))
      .where(
        and(
          isNull(seguimientos.deletedAt),
          filtros?.paqueteId
            ? eq(seguimientos.paqueteId, filtros.paqueteId)
            : undefined,
        ),
      )
      .orderBy(desc(seguimientos.id));
  }
}
