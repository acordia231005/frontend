import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IesService } from '../../services/ies';

@Component({
  selector: 'app-profesor',
  imports: [CommonModule],
  templateUrl: './profesor.html',
  styleUrl: './profesor.css',
})
export class Profesor implements OnInit {
  private api = inject(IesService);

  profesores: any[] = [];

  ngOnInit() {
    this.api.getProfesores().subscribe({
      next: (data) => {
        this.profesores = data;
      }
    });
  }
 }
