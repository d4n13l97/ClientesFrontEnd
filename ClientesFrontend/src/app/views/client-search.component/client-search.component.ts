import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { ClientService } from '../../services/client.service';
import { Client } from '../../models/client.model';

@Component({
  
  selector: 'app-client-search.component',
  templateUrl: './client-search.component.html',
  styleUrls: ['./client-search.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ]
})
export class ClientSearchComponent {
  identification: string = '';
  client: Client | null = null;
  loading = false;
  error: string | null = null;

  constructor(private clientService: ClientService) {}

  searchClient() {
    this.loading = true;
    this.error = null;
    this.client = null;

    this.clientService.getClientByIdNumber(this.identification).subscribe({
      next: (data) => {
        this.client = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Cliente no encontrado o error de conexión.';
        this.loading = false;
      }
    });
  }
}
