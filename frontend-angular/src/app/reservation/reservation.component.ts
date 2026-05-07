import { Component, OnInit } from '@angular/core';
import { ReservationService } from './reservation.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [CommonModule],
  template: '<div *ngFor="let r of reservations"> {{ r.nomClient }} - {{ r.statut }} <button (click)="confirmer(r.id)">Confirmer</button></div>'
})
export class ReservationComponent implements OnInit {
  reservations: any[] = [];
  constructor(private service: ReservationService) {}
  ngOnInit() { this.service.getReservations().subscribe(res => this.reservations = res); }
  confirmer(id: number) { this.service.confirmer(id).subscribe(() => this.ngOnInit()); }
}