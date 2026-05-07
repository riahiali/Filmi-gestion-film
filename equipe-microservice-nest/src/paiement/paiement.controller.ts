import { Controller, Post, Body } from '@nestjs/common';
@Controller('api/paiements')
export class PaiementController {
  @Post()
  traiterPaiement(@Body() data: any) {
    return { statut: 'PAYE', montant: data.montant, transactionId: Math.floor(Math.random() * 10000) };
  }
}
