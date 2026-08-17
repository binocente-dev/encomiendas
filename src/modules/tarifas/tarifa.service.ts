import { Injectable } from '@nestjs/common';
import { asc, isNull } from 'drizzle-orm';
import { DrizzleService } from '../../drizzle/drizzle.service';
import { tarifas } from '../../drizzle/Schema/tarifa';
import { manejarErrorDb } from '../../common/helpers/db-error.helper';
import { CreateTarifaDto } from './dto/create-tarifa.dto';

@Injectable()
export class TarifaService {
  constructor(private readonly drizzle: DrizzleService) {}

  /** Crea una tarifa. Nombre duplicado -> 409. */
  async crear(dto: CreateTarifaDto) {
    try {
      const [tarifa] = await this.drizzle.db
        .insert(tarifas)
        .values(dto)
        .returning();
      return tarifa;
    } catch (error) {
      manejarErrorDb(error);
    }
  }

  /** Lista todas las tarifas (sin las eliminadas lógicamente). */
  async listar() {
    return this.drizzle.db
      .select()
      .from(tarifas)
      .where(isNull(tarifas.deletedAt))
      .orderBy(asc(tarifas.id));
  }
}
