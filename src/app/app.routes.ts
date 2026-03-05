import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Course } from './course/course';
import { CourseCard } from './course-card/course-card';
import { CourseList } from './course-list/course-list';
import { PageNotFound } from './page-not-found/page-not-found';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'course/:id', component: Course },
  { path: 'course-card', component: CourseCard },
  { path: 'course-list', component: CourseList },
  { path: '**', component: PageNotFound },
];