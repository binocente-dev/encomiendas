import { Injectable, NotFoundException } from '@nestjs/common';
import { and, asc, eq, isNull } from 'drizzle-orm';
import { DrizzleService } from '../../drizzle/drizzle.service';
import { agencias } from '../../drizzle/Schema/agencia';
import { manejarErrorDb } from '../../common/helpers/db-error.helper';
import { CreateAgenciaDto } from './dto/create-agencia.dto';
import { UpdateAgenciaDto } from './dto/update-agencia.dto';

@Injectable()
export class AgenciaService {
  constructor(private readonly drizzle: DrizzleService) {}

  /** Crea una agencia. Nombre duplicado -> 409. */
  async crear(dto: CreateAgenciaDto) {
    try {
      const [agencia] = await this.drizzle.db
        .insert(agencias)
        .values(dto)
        .returning();
      return agencia;
    } catch (error) {
      manejarErrorDb(error);
    }
  }

  /** Lista todas las agencias (sin las eliminadas lógicamente). */
  async listar() {
    return this.drizzle.db
      .select()
      .from(agencias)
      .where(isNull(agencias.deletedAt))
      .orderBy(asc(agencias.id));
  }

  /** Obtiene una agencia por id. Si no existe -> 404. */
  async obtenerPorId(id: number) {
    const [agencia] = await this.drizzle.db
      .select()
      .from(agencias)
      .where(and(eq(agencias.id, id), isNull(agencias.deletedAt)));

    if (!agencia) {
      throw new NotFoundException(`La agencia con id ${id} no existe`);
    }
    return agencia;
  }

  /** Actualiza una agencia. Si no existe -> 404. */
  async actualizar(id: number, dto: UpdateAgenciaDto) {
    await this.obtenerPorId(id);
    try {
      const [agencia] = await this.drizzle.db
        .update(agencias)
        .set({ ...dto, updatedAt: new Date() })
        .where(eq(agencias.id, id))
        .returning();
      return agencia;
    } catch (error) {
      manejarErrorDb(error);
    }
  }

  /** Borrado lógico: setea deletedAt, el registro deja de devolverse pero sigue en la BD. */
  async eliminar(id: number) {
    await this.obtenerPorId(id);
    const [agencia] = await this.drizzle.db
      .update(agencias)
      .set({ deletedAt: new Date(), updatedAt: new Date() })
      .where(eq(agencias.id, id))
      .returning();
    return agencia;
  }
}
