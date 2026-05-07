import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private apiUrl = 'http://localhost:8060/reservation-service/api/reservations';

  constructor(private http: HttpClient) {}

  getReservations(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  creerReservation(res: any): Observable<any> { return this.http.post(this.apiUrl, res); }
  confirmer(id: number): Observable<any> { return this.http.put(this.apiUrl + '/' + id + '/confirmer', {}); }
  annuler(id: number): Observable<any> { return this.http.delete(this.apiUrl + '/' + id); }
}
