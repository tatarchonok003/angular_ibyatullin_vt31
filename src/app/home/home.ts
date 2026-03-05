import { Component } from '@angular/core';
import { CourseList } from '../course-list/course-list';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CourseList, CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  // Данные для чата
  comments: { author: string; text: string; date: Date }[] = [];

  // Для двусторонней привязки
  newCommentAuthor = '';
  newCommentText = '';

  // Для привязки к атрибуту HTML
  maxLength = 200;

  // Для привязки к классу CSS
  isHighlighted = false;

  // Для привязки к стилю
  commentColor = '#333';

  // Для привязки свойства DOM (placeholder)
  authorPlaceholder = 'Ваше имя';
  textPlaceholder = 'Ваш комментарий';

  // Метод, вызываемый по клику (привязка метода)
  addComment() {
    if (this.newCommentAuthor.trim() && this.newCommentText.trim()) {
      this.comments.push({
        author: this.newCommentAuthor,
        text: this.newCommentText,
        date: new Date()
      });
      this.newCommentAuthor = '';
      this.newCommentText = '';
    }
  }

  // Методы для демонстрации привязок класса и стиля
  toggleHighlight() {
    this.isHighlighted = !this.isHighlighted;
  }

  changeColor(color: string) {
    this.commentColor = color;
  }
}