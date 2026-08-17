import { Module } from '@nestjs/common';
import { DrizzleModule } from '../../drizzle/drizzle.module';
import { PaqueteController } from './paquete.controller';
import { PaqueteService } from './paquete.service';

@Module({
  imports: [DrizzleModule],
  controllers: [PaqueteController],
  providers: [PaqueteService],
})
export class PaqueteModule {}
