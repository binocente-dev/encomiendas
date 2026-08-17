import { Injectable, NotFoundException } from '@nestjs/common';
import { and, asc, eq, isNull } from 'drizzle-orm';
import { DrizzleService } from '../../drizzle/drizzle.service';
import { clientes } from '../../drizzle/Schema/cliente';
import { manejarErrorDb } from '../../common/helpers/db-error.helper';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Injectable()
export class ClienteService {
  constructor(private readonly drizzle: DrizzleService) {}

  /** Crea un cliente. Documento duplicado -> 409. */
  async crear(dto: CreateClienteDto) {
    try {
      const [cliente] = await this.drizzle.db
        .insert(clientes)
        .values(dto)
        .returning();
      return cliente;
    } catch (error) {
      manejarErrorDb(error);
    }
  }

  /** Lista todos los clientes (sin los eliminados lógicamente). */
  async listar() {
    return this.drizzle.db
      .select()
      .from(clientes)
      .where(isNull(clientes.deletedAt))
      .orderBy(asc(clientes.id));
  }

  /** Obtiene un cliente por id. Si no existe -> 404. */
  async obtenerPorId(id: number) {
    const [cliente] = await this.drizzle.db
      .select()
      .from(clientes)
      .where(and(eq(clientes.id, id), isNull(clientes.deletedAt)));

    if (!cliente) {
      throw new NotFoundException(`El cliente con id ${id} no existe`);
    }
    return cliente;
  }

  /** Actualiza un cliente. Si no existe -> 404. */
  async actualizar(id: number, dto: UpdateClienteDto) {
    await this.obtenerPorId(id);
    try {
      const [cliente] = await this.drizzle.db
        .update(clientes)
        .set({ ...dto, updatedAt: new Date() })
        .where(eq(clientes.id, id))
        .returning();
      return cliente;
    } catch (error) {
      manejarErrorDb(error);
    }
  }

  /** Borrado lógico: setea deletedAt, el registro deja de devolverse pero sigue en la BD. */
  async eliminar(id: number) {
    await this.obtenerPorId(id);
    const [cliente] = await this.drizzle.db
      .update(clientes)
      .set({ deletedAt: new Date(), updatedAt: new Date() })
      .where(eq(clientes.id, id))
      .returning();
    return cliente;
  }
}
