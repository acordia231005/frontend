import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IesService } from '../../services/ies';

@Component({
  selector: 'app-asignatura',
  imports: [CommonModule],
  templateUrl: './asignatura.html',
  styleUrl: './asignatura.css',
})
export class Asignatura implements OnInit {
  private api = inject(IesService);

  asignaturas: any[] = [];

  ngOnInit() {
    this.api.getAsignaturas().subscribe({
      next: (data) => {
        this.asignaturas = data;
      }
    });
  }

}
