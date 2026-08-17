import { Module } from '@nestjs/common';
import { DrizzleModule } from '../../drizzle/drizzle.module';
import { ClienteController } from './cliente.controller';
import { ClienteService } from './cliente.service';

@Module({
  imports: [DrizzleModule],
  controllers: [ClienteController],
  providers: [ClienteService],
})
export class ClienteModule {}
