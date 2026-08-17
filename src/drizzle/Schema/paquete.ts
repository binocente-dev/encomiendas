import {
  doublePrecision,
  integer,
  pgTable,
  serial,
  timestamp,
  varchar,
} from 'drizzle-orm/pg-core';
import { InferInsertModel, InferSelectModel } from 'drizzle-orm';
import { agencias } from './agencia';
import { clientes } from './cliente';
import { repartidores } from './repartidor';
import { tarifas } from './tarifa';

/**
 * Tabla 5: PAQUETES (tabla central)
 * Cada encomienda: quién la envía, a qué agencia va, cuánto se cobra según el tamaño
 * y quién sale a repartirla.
 * Se relaciona con: agencias (origen y destino), clientes (remitente), tarifas, repartidores y seguimientos.
 */
export const paquetes = pgTable('paquetes', {
  id: serial('id').primaryKey(),
  codigo: varchar('codigo', { length: 20 }).notNull().unique(),
  descripcion: varchar('descripcion', { length: 255 }).notNull(),
  peso: doublePrecision('peso').notNull(),
  estado: varchar('estado', { length: 30 }).notNull().default('REGISTRADO'),
  costo: doublePrecision('costo').notNull(),
  agenciaOrigenId: integer('agencia_origen_id')
    .notNull()
    .references(() => agencias.id, { onDelete: 'restrict' }),
  agenciaDestinoId: integer('agencia_destino_id')
    .notNull()
    .references(() => agencias.id, { onDelete: 'restrict' }),
  clienteRemitenteId: integer('cliente_remitente_id')
    .notNull()
    .references(() => clientes.id, { onDelete: 'restrict' }),
  repartidorId: integer('repartidor_id').references(() => repartidores.id, {
    onDelete: 'set null',
  }),
  tarifaId: integer('tarifa_id')
    .notNull()
    .references(() => tarifas.id, { onDelete: 'restrict' }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true }),
});

export type Paquete = InferSelectModel<typeof paquetes>;
export type NuevoPaquete = InferInsertModel<typeof paquetes>;
