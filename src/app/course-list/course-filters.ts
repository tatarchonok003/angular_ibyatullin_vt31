import { Component, Input, Output, EventEmitter, ContentChild, ElementRef, AfterContentInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-course-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './course-filters.html',
  styleUrls: ['./course-filters.scss']
})
export class CourseFilters implements AfterContentInit {
  @Input() selectedCategory: string = 'all';
  @Input() minPrice: number = 0;
  @Input() categoryOptions: { value: string; label: string }[] = [];

  @Output() selectedCategoryChange = new EventEmitter<string>();
  @Output() minPriceChange = new EventEmitter<number>();
  @Output() filterChange = new EventEmitter<void>();

  @ContentChild('resetButton') resetButtonRef!: ElementRef<HTMLButtonElement>;

  ngAfterContentInit(): void {
    if (this.resetButtonRef) {
      this.resetButtonRef.nativeElement.textContent = 'Сбросить фильтры';
      this.resetButtonRef.nativeElement.style.backgroundColor = '#dc3545';
      this.resetButtonRef.nativeElement.style.color = 'white';
      this.resetButtonRef.nativeElement.style.border = 'none';
      this.resetButtonRef.nativeElement.style.padding = '6px 12px';
      this.resetButtonRef.nativeElement.style.borderRadius = '4px';
      this.resetButtonRef.nativeElement.style.cursor = 'pointer';
    }
  }

  onCategoryChange(): void {
    this.selectedCategoryChange.emit(this.selectedCategory);
    this.filterChange.emit();
  }

  onPriceChange(): void {
    this.minPriceChange.emit(this.minPrice);
    this.filterChange.emit();
  }
}