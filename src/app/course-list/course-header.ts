import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-course-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-header.html',
  styleUrls: ['./course-header.scss']
})
export class CourseHeader {
  @Input() selectedCategory: string = 'all';
}