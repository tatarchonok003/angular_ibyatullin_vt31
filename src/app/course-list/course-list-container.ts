import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CourseCard } from '../course-card/course-card';
import { CourseItem } from '../course.service';

@Component({
  selector: 'app-course-list-container',
  standalone: true,
  imports: [CommonModule, CourseCard],
  templateUrl: './course-list-container.html',
  styleUrls: ['./course-list-container.scss']
})
export class CourseListContainer {
  @Input() courses: CourseItem[] = [];
  @Input() viewMode: 'grid' | 'list' = 'grid';
}