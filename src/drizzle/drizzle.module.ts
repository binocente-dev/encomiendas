import { Module } from '@nestjs/common';
import { DrizzleService } from './drizzle.service';

/**
 * DrizzleModule: provee DrizzleService a toda la aplicación.
 */
@Module({
  providers: [DrizzleService],
  exports: [DrizzleService],
})
export class DrizzleModule {}
