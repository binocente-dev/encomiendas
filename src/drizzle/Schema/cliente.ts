import {
  pgTable,
  serial,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';

/**
 * Tabla 2: CLIENTES
 * Personas que envían (o reciben) encomiendas.
 * Se relaciona con: paquetes (cliente remitente).
 */
export const clientes = pgTable('clientes', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 150 }).notNull(),
  documento: varchar('documento', { length: 20 }).notNull().unique(),
  telefono: varchar('telefono', { length: 20 }),
  email: varchar('email', { length: 150 }),
  direccion: varchar('direccion', { length: 255 }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});

export type Cliente = InferSelectModel<typeof clientes>;
export type NuevoCliente = InferInsertModel<typeof clientes>;
