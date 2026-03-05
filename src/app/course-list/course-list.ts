import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CourseService, CourseItem } from '../course.service';
import { CourseFilters } from './course-filters';
import { CourseHeader } from './course-header';
import { NoCoursesMessage } from './no-courses-message';
import { CourseListContainer } from './course-list-container';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    CourseFilters,
    CourseHeader,
    NoCoursesMessage,
    CourseListContainer
  ],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.scss']
})
export class CourseList implements OnInit {
  allCourses: CourseItem[] = [];
  filteredCourses: CourseItem[] = [];

  categoryOptions = [
    { value: 'all', label: 'Все категории' },
    { value: 'beginner', label: 'Начинающий' },
    { value: 'intermediate', label: 'Средний' },
    { value: 'advanced', label: 'Продвинутый' }
  ];

  selectedCategory = 'all';
  minPrice = 0;
  viewMode: 'grid' | 'list' = 'grid';

  @ViewChild(CourseFilters) filtersComponent!: CourseFilters;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.allCourses = this.courseService.getCourses();
    this.applyFilter();
  }

  applyFilter(): void {
    this.filteredCourses = this.allCourses.filter(course => {
      const categoryMatch = this.selectedCategory === 'all' || course.category === this.selectedCategory;
      const priceMatch = course.priceValue >= this.minPrice;
      return categoryMatch && priceMatch;
    });
  }

  resetFilters(): void {
    this.selectedCategory = 'all';
    this.minPrice = 0;
    this.applyFilter();
    console.log('Фильтры сброшены. Компонент фильтров:', this.filtersComponent);
  }

  toggleViewMode(mode: 'grid' | 'list'): void {
    this.viewMode = mode;
  }
}