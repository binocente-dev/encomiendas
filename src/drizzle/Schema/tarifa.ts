import {
  doublePrecision,
  pgTable,
  serial,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';

/**
 * Tabla 4: TARIFAS
 * Precio según el tamaño del paquete (Pequeño, Mediano, Grande).
 * Se relaciona con: paquetes (tarifa_id).
 */
export const tarifas = pgTable('tarifas', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 50 }).notNull().unique(),
  descripcion: varchar('descripcion', { length: 255 }),
  precioBase: doublePrecision('precio_base').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});

export type Tarifa = InferSelectModel<typeof tarifas>;
export type NuevaTarifa = InferInsertModel<typeof tarifas>;
