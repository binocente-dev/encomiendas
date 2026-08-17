import { Module } from '@nestjs/common';
import { DrizzleModule } from '../../drizzle/drizzle.module';
import { RepartidorController } from './repartidor.controller';
import { RepartidorService } from './repartidor.service';

@Module({
  imports: [DrizzleModule],
  controllers: [RepartidorController],
  providers: [RepartidorService],
})
export class RepartidorModule {}
