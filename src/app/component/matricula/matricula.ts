import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IesService } from '../../services/ies';

@Component({
  selector: 'app-matricula',
  imports: [CommonModule],
  templateUrl: './matricula.html',
  styleUrl: './matricula.css',
})
export class Matricula implements OnInit{
   private api = inject(IesService);

  matriculas: any[] = [];

  ngOnInit() {
    this.api.getMatriculas().subscribe({
      next: (data) => {
        this.matriculas = data;
      }
    });
  } 

}
