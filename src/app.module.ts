import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DrizzleModule } from './drizzle/drizzle.module';
import { AgenciaModule } from './modules/agencias/agencia.module';
import { ClienteModule } from './modules/clientes/cliente.module';
import { TarifaModule } from './modules/tarifas/tarifa.module';
import { RepartidorModule } from './modules/repartidores/repartidor.module';
import { PaqueteModule } from './modules/paquetes/paquete.module';
import { SeguimientoModule } from './modules/seguimientos/seguimiento.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    DrizzleModule,
    // Un módulo por tabla (6 tablas en total)
    AgenciaModule,
    ClienteModule,
    TarifaModule,
    RepartidorModule,
    PaqueteModule,
    SeguimientoModule,
  ],
})
export class AppModule {}
