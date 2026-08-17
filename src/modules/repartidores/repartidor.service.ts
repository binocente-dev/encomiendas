import { Injectable, NotFoundException } from '@nestjs/common';
import { asc, eq, isNull } from 'drizzle-orm';
import { DrizzleService } from '../../drizzle/drizzle.service';
import { repartidores } from '../../drizzle/Schema/repartidor';
import { agencias } from '../../drizzle/Schema/agencia';
import { manejarErrorDb } from '../../common/helpers/db-error.helper';
import { CreateRepartidorDto } from './dto/create-repartidor.dto';

@Injectable()
export class RepartidorService {
  constructor(private readonly drizzle: DrizzleService) {}

  /**
   * Crea un repartidor. La relación se nota: se envía agenciaId y debe existir (404 si no).
   * Documento duplicado -> 409.
   */
  async crear(dto: CreateRepartidorDto) {
    const [agencia] = await this.drizzle.db
      .select()
      .from(agencias)
      .where(eq(agencias.id, dto.agenciaId));

    if (!agencia) {
      throw new NotFoundException(
        `La agencia con id ${dto.agenciaId} no existe`,
      );
    }

    try {
      const [repartidor] = await this.drizzle.db
        .insert(repartidores)
        .values(dto)
        .returning();
      return repartidor;
    } catch (error) {
      manejarErrorDb(error);
    }
  }

  /** Lista los repartidores con el nombre de su agencia (relación visible). */
  async listar() {
    return this.drizzle.db
      .select({
        id: repartidores.id,
        agenciaId: repartidores.agenciaId,
        agenciaNombre: agencias.nombre,
        nombre: repartidores.nombre,
        documento: repartidores.documento,
        telefono: repartidores.telefono,
        createdAt: repartidores.createdAt,
        updatedAt: repartidores.updatedAt,
      })
      .from(repartidores)
      .leftJoin(agencias, eq(repartidores.agenciaId, agencias.id))
      .where(isNull(repartidores.deletedAt))
      .orderBy(asc(repartidores.id));
  }
}
