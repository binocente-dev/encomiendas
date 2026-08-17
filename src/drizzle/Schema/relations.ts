import { relations } from 'drizzle-orm';
import { agencias } from './agencia';
import { clientes } from './cliente';
import { paquetes } from './paquete';
import { repartidores } from './repartidor';
import { tarifas } from './tarifa';
import { seguimientos } from './seguimiento';

/**
 * Relaciones entre las seis tablas.
 * Ninguna tabla queda suelta: todas se conectan a través de paquetes y seguimientos.
 */
export const agenciasRelations = relations(agencias, ({ many }) => ({
  repartidores: many(repartidores),
  paquetesOrigen: many(paquetes, { relationName: 'paquetesOrigen' }),
  paquetesDestino: many(paquetes, { relationName: 'paquetesDestino' }),
  seguimientos: many(seguimientos),
}));

export const clientesRelations = relations(clientes, ({ many }) => ({
  paquetesRemitidos: many(paquetes),
}));

export const repartidoresRelations = relations(repartidores, ({ one, many }) => ({
  agencia: one(agencias, {
    fields: [repartidores.agenciaId],
    references: [agencias.id],
  }),
  paquetes: many(paquetes),
  seguimientos: many(seguimientos),
}));

export const tarifasRelations = relations(tarifas, ({ many }) => ({
  paquetes: many(paquetes),
}));

export const paquetesRelations = relations(paquetes, ({ one, many }) => ({
  agenciaOrigen: one(agencias, {
    fields: [paquetes.agenciaOrigenId],
    references: [agencias.id],
    relationName: 'paquetesOrigen',
  }),
  agenciaDestino: one(agencias, {
    fields: [paquetes.agenciaDestinoId],
    references: [agencias.id],
    relationName: 'paquetesDestino',
  }),
  clienteRemitente: one(clientes, {
    fields: [paquetes.clienteRemitenteId],
    references: [clientes.id],
  }),
  repartidor: one(repartidores, {
    fields: [paquetes.repartidorId],
    references: [repartidores.id],
  }),
  tarifa: one(tarifas, {
    fields: [paquetes.tarifaId],
    references: [tarifas.id],
  }),
  seguimientos: many(seguimientos),
}));

export const seguimientosRelations = relations(seguimientos, ({ one }) => ({
  paquete: one(paquetes, {
    fields: [seguimientos.paqueteId],
    references: [paquetes.id],
  }),
  agencia: one(agencias, {
    fields: [seguimientos.agenciaId],
    references: [agencias.id],
  }),
  repartidor: one(repartidores, {
    fields: [seguimientos.repartidorId],
    references: [repartidores.id],
  }),
}));
