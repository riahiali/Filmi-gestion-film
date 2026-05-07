import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PaiementModule } from './paiement/paiement.module';

@Module({
  imports: [PaiementModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
