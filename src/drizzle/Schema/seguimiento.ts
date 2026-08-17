import {
  integer,
  pgTable,
  serial,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { agencias } from './agencia';
import { paquetes } from './paquete';
import { repartidores } from './repartidor';

/**
 * Tabla 6: SEGUIMIENTOS
 * Historial de cada cambio de manos del paquete: dónde está y quién lo lleva.
 * Se relaciona con: paquetes (paquete_id), agencias (agencia_id) y repartidores (repartidor_id).
 */
export const seguimientos = pgTable('seguimientos', {
  id: serial('id').primaryKey(),
  paqueteId: integer('paquete_id')
    .notNull()
    .references(() => paquetes.id, { onDelete: 'cascade' }),
  agenciaId: integer('agencia_id').references(() => agencias.id, {
    onDelete: 'set null',
  }),
  repartidorId: integer('repartidor_id').references(() => repartidores.id, {
    onDelete: 'set null',
  }),
  estado: varchar('estado', { length: 30 }).notNull(),
  descripcion: varchar('descripcion', { length: 255 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});

export type Seguimiento = InferSelectModel<typeof seguimientos>;
export type NuevoSeguimiento = InferInsertModel<typeof seguimientos>;
