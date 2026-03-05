import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseItem } from '../course.service';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-card.html',
  styleUrls: ['./course-card.scss']
})
export class CourseCard {
  @Input() course!: CourseItem;

  // Для ngClass (ЛР3) – класс в зависимости от цены
  get cardClass(): string {
    return this.course.priceValue > 14000 ? 'premium-course' : '';
  }

  // Для ngStyle (ЛР3) – стиль рамки в зависимости от рейтинга
  get cardStyle(): { [key: string]: string } {
    return {
      'border-color': this.course.rating >= 4.5 ? 'gold' : (this.course.rating >= 4 ? 'silver' : '#ccc'),
      'border-width': '2px',
      'border-style': 'solid'
    };
  }
}