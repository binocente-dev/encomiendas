import {
  pgTable,
  serial,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';

/**
 * Tabla 1: AGENCIAS
 * Sucursales de la agencia de encomiendas.
 * Se relaciona con: repartidores, paquetes (origen y destino) y seguimientos.
 */
export const agencias = pgTable('agencias', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 100 }).notNull().unique(),
  direccion: varchar('direccion', { length: 255 }).notNull(),
  ciudad: varchar('ciudad', { length: 100 }).notNull(),
  telefono: varchar('telefono', { length: 20 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});

export type Agencia = InferSelectModel<typeof agencias>;
export type NuevaAgencia = InferInsertModel<typeof agencias>;
