import {
  integer,
  pgTable,
  serial,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { agencias } from './agencia';

/**
 * Tabla 3: REPARTIDORES
 * Personal que sale a repartir las encomiendas. Cada repartidor pertenece a una agencia.
 * Se relaciona con: agencias (agencia_id) y paquetes / seguimientos.
 */
export const repartidores = pgTable('repartidores', {
  id: serial('id').primaryKey(),
  agenciaId: integer('agencia_id')
    .notNull()
    .references(() => agencias.id, { onDelete: 'restrict' }),
  nombre: varchar('nombre', { length: 150 }).notNull(),
  documento: varchar('documento', { length: 20 }).notNull().unique(),
  telefono: varchar('telefono', { length: 20 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});

export type Repartidor = InferSelectModel<typeof repartidores>;
export type NuevoRepartidor = InferInsertModel<typeof repartidores>;
