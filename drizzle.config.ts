import { defineConfig } from 'drizzle-kit';
import 'dotenv/config';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/drizzle/Schema/index.ts',
  out: './src/drizzle/migrations',
  dbCredentials: {
    url:
      process.env.DATABASE_URL ??
      'postgres://usuario:password@localhost:5432/prueba_encomiendas',
  },
  verbose: true,
  strict: true,
});
