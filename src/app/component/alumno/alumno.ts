import { Component, OnInit, inject,  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IesService } from '../../services/ies';

@Component({
  selector: 'app-alumno',
  imports: [CommonModule],
  templateUrl: './alumno.html',
  styleUrl: './alumno.css',
})
export class Alumno implements OnInit {
  private api = inject(IesService);

  alumnos: any[] = [];

  ngOnInit() {
    this.api.getAlumnos().subscribe({
      next: (data) => {
        this.alumnos = data;
      }
    });
  }
}
