import { Module } from '@nestjs/common';
import { DrizzleModule } from '../../drizzle/drizzle.module';
import { TarifaController } from './tarifa.controller';
import { TarifaService } from './tarifa.service';

@Module({
  imports: [DrizzleModule],
  controllers: [TarifaController],
  providers: [TarifaService],
})
export class TarifaModule {}
