import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Client } from '../models/client.model';

@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private apiUrl = 'https://localhost:7111/api/clientes'; // tu backend

  constructor(private http: HttpClient) {}

  // buscar cliente por identificacion
  getClientByIdNumber(identificacion: string): Observable<Client> {
    return this.http.get<Client>(`${this.apiUrl}/${identificacion}`);
  }
}

