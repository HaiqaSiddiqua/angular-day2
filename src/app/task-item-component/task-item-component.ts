import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-item-component', //this is your html tag name
  imports: [],
  templateUrl: './task-item-component.html',
  styleUrl: './task-item-component.scss',
})
export class TaskItemComponent { //this is  TypeScript class name
  @Input() task!: Task;

  @Output() toggleComplete = new EventEmitter<number>(); // sends the task's id

  onToggle() {
    console.log('Checkbox clicked, task id:', this.task.id);
    this.toggleComplete.emit(this.task.id);
  }
}
