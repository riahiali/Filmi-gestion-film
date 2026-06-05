import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FilmService {
  private apiUrl = 'http://localhost:8060/films';
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  getById(id: number): Observable<any> { return this.http.get<any>(`${this.apiUrl}/${id}`); }
  create(data: any): Observable<any> { return this.http.post<any>(this.apiUrl, data); }
  update(id: number, data: any): Observable<any> { return this.http.put<any>(`${this.apiUrl}/${id}`, data); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
  getByCategory(categoryId: number): Observable<any[]> { return this.http.get<any[]>(`${this.apiUrl}/category/${categoryId}`); }
  getTopReserved(): Observable<any[]> { return this.http.get<any[]>(`${this.apiUrl}/top-reserved`); }
}

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private apiUrl = 'http://localhost:8060/categories';
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  getById(id: number): Observable<any> { return this.http.get<any>(`${this.apiUrl}/${id}`); }
  create(data: any): Observable<any> { return this.http.post<any>(this.apiUrl, data); }
  update(id: number, data: any): Observable<any> { return this.http.put<any>(`${this.apiUrl}/${id}`, data); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}

@Injectable({ providedIn: 'root' })
export class SalleService {
  private apiUrl = 'http://localhost:8060/salles';
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  getById(id: number): Observable<any> { return this.http.get<any>(`${this.apiUrl}/${id}`); }
  create(data: any): Observable<any> { return this.http.post<any>(this.apiUrl, data); }
  update(id: number, data: any): Observable<any> { return this.http.put<any>(`${this.apiUrl}/${id}`, data); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
  getOccupancy(id: number): Observable<number> { return this.http.get<number>(`${this.apiUrl}/${id}/occupation`); }
  getAvailable(): Observable<any[]> { return this.http.get<any[]>(`${this.apiUrl}/disponibles`); }
}

@Injectable({ providedIn: 'root' })
export class SeanceService {
  private apiUrl = 'http://localhost:8060/seances';
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  getById(id: number): Observable<any> { return this.http.get<any>(`${this.apiUrl}/${id}`); }
  create(data: any): Observable<any> { return this.http.post<any>(this.apiUrl, data); }
  update(id: number, data: any): Observable<any> { return this.http.put<any>(`${this.apiUrl}/${id}`, data); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
  getUpcoming(): Observable<any[]> { return this.http.get<any[]>(`${this.apiUrl}/upcoming`); }
  getRevenueEstimation(): Observable<number> { return this.http.get<number>(`${this.apiUrl}/revenue-estimation`); }
}

@Injectable({ providedIn: 'root' })
export class ReservationService {
  private apiUrl = 'http://localhost:8060/api/reservations';
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  getById(id: number): Observable<any> { return this.http.get<any>(`${this.apiUrl}/${id}`); }
  create(data: any): Observable<any> { return this.http.post<any>(this.apiUrl, data); }
  update(id: number, data: any): Observable<any> { return this.http.put<any>(`${this.apiUrl}/${id}`, data); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
  confirm(id: number): Observable<any> { return this.http.put<any>(`${this.apiUrl}/${id}/confirm`, {}); }
  getByUser(userId: number): Observable<any[]> { return this.http.get<any[]>(`${this.apiUrl}/user/${userId}`); }
}

@Injectable({ providedIn: 'root' })
export class PaiementService {
  private apiUrl = 'http://localhost:8060/api/paiements';
  constructor(private http: HttpClient) { }
  getAll(): Observable<any[]> { return this.http.get<any[]>(this.apiUrl); }
  getById(id: number): Observable<any> { return this.http.get<any>(`${this.apiUrl}/${id}`); }
  create(data: any): Observable<any> { return this.http.post<any>(this.apiUrl, data); }
  getStatistics(): Observable<any> { return this.http.get<any>(`${this.apiUrl}/statistics`); }
  getInvoice(id: number): Observable<Blob> { return this.http.get(`${this.apiUrl}/${id}/facture`, { responseType: 'blob' }); }
}
