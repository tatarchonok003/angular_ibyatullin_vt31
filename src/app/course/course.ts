import {
  Component, Input, OnInit, OnChanges, DoCheck, AfterViewInit,
  AfterViewChecked, AfterContentInit, AfterContentChecked,
  SimpleChanges, ChangeDetectorRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CourseService, CourseItem } from '../course.service';

@Component({
  selector: 'app-course',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course.html',
  styleUrls: ['./course.scss']
})
export class Course implements OnInit, OnChanges, DoCheck,
  AfterViewInit, AfterViewChecked, AfterContentInit, AfterContentChecked {

  @Input() courseId: string = '';        // для демонстрации ngOnChanges
  @Input() showDetails: boolean = true;  // переключение деталей

  course: CourseItem | undefined;
  private previousId: string = '';

  constructor(
    private route: ActivatedRoute,
    private courseService: CourseService,
    private cdr: ChangeDetectorRef
  ) {
    console.log('Constructor');
  }

  // 1. ngOnChanges – вызывается при изменении входных свойств
  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges', changes);
    if (changes['courseId'] && !changes['courseId'].firstChange) {
      this.loadCourse();
    }
  }

  // 2. ngOnInit – вызывается один раз после первого ngOnChanges
  ngOnInit(): void {
    console.log('ngOnInit');
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.courseId = id;
        this.loadCourse();
      }
    });
  }

  // 3. ngDoCheck – вызывается при каждой проверке изменений
  ngDoCheck(): void {
    console.log('ngDoCheck');
    if (this.courseId !== this.previousId) {
      console.log('ngDoCheck: courseId изменился');
      this.previousId = this.courseId;
    }
  }

  // 4. ngAfterContentInit – после проецирования внешнего контента
  ngAfterContentInit(): void {
    console.log('ngAfterContentInit');
  }

  // 5. ngAfterContentChecked – после каждой проверки спроецированного контента
  ngAfterContentChecked(): void {
    console.log('ngAfterContentChecked');
  }

  // 6. ngAfterViewInit – после инициализации представления
  ngAfterViewInit(): void {
    console.log('ngAfterViewInit');
  }

  // 7. ngAfterViewChecked – после каждой проверки представления
  ngAfterViewChecked(): void {
    console.log('ngAfterViewChecked');
  }

  private loadCourse(): void {
    if (!this.courseId) return;
    const allCourses = this.courseService.getCourses();
    this.course = allCourses.find(c => c.id.toString() === this.courseId);
  }

  changeCourseId(newId: string): void {
    this.courseId = newId; // вызовет ngOnChanges
  }

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }
}