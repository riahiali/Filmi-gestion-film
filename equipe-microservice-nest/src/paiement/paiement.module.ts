import { Module } from '@nestjs/common';
import { PaiementController } from './paiement.controller';
@Module({ controllers: [PaiementController] })
export class PaiementModule {}
