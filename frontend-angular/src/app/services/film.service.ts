import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FilmService {
  private apiUrl = 'http://localhost:8060/films';

  constructor(private http: HttpClient) { }

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  create(film: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, film);
  }

  update(id: number, film: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, film);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getByCategory(categoryId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/category/${categoryId}`);
  }

  getTopReserved(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/top-reserved`);
  }
}
