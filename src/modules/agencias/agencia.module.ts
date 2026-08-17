import { Module } from '@nestjs/common';
import { DrizzleModule } from '../../drizzle/drizzle.module';
import { AgenciaController } from './agencia.controller';
import { AgenciaService } from './agencia.service';

@Module({
  imports: [DrizzleModule],
  controllers: [AgenciaController],
  providers: [AgenciaService],
})
export class AgenciaModule {}
