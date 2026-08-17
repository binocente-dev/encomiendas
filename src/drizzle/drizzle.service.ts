import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool } from 'pg';
import { drizzle, NodePgDatabase } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import * as schema from './Schema';

/**
 * DrizzleService: gestiona la conexión a PostgreSQL (pool de `pg`)
 * y expone la instancia tipada de Drizzle con todo el schema.
 */
@Injectable()
export class DrizzleService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DrizzleService.name);
  private readonly pool: Pool;
  readonly db: NodePgDatabase<typeof schema>;

  constructor(private readonly configService: ConfigService) {
    const connectionString =
      this.configService.get<string>('DATABASE_URL') ??
      'postgres://usuario:password@localhost:5432/prueba_encomiendas';

    this.pool = new Pool({ connectionString });
    this.db = drizzle(this.pool, { schema });
  }

  async onModuleInit(): Promise<void> {
    // Aplica las migraciones pendientes al arrancar (idempotente).
    try {
      await migrate(this.db, {
        migrationsFolder: 'src/drizzle/migrations',
      });
      this.logger.log('Migraciones aplicadas correctamente');
    } catch (error) {
      this.logger.error(
        'No se pudieron aplicar las migraciones. Revisa que PostgreSQL esté levantado y DATABASE_URL sea correcto.',
        error instanceof Error ? error.stack : String(error),
      );
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }
}
