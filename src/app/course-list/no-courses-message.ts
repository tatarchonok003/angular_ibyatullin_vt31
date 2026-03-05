import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-no-courses-message',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="no-courses">Нет курсов, соответствующих критериям.</div>`,
  styles: [`
    .no-courses {
      padding: 40px;
      text-align: center;
      color: #6c757d;
      font-size: 1.2rem;
    }
  `]
})
export class NoCoursesMessage { }