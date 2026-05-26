import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class IesService {
  private http = inject(HttpClient);
  private readonly URL = 'http://localhost:8080';

  getAlumnos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.URL}/alumno`);
  }

  getProfesores(): Observable<any[]> {
    return this.http.get<any[]>(`${this.URL}/profesor`);
  }

  getAsignaturas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.URL}/asignatura`);
  }

  getMatriculas(): Observable<any[]> {
    return this.http.get<any[]>(`${this.URL}/matricula`);
  }
}
