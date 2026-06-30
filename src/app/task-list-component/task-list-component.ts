import { Component } from '@angular/core';
import { Task } from '../task.model';
import { TaskItemComponent } from '../task-item-component/task-item-component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list-component',
  imports: [TaskItemComponent, FormsModule],
  templateUrl: './task-list-component.html',
  styleUrl: './task-list-component.scss',
})
export class TaskListComponent {
  
  newTaskTitle : string ='';
  newTaskPriority : 'Low' | 'Medium' | 'High' = 'Medium';

  tasks: Task[] = [
    { id:1, title: "fill workbook", completed: false, priority: 'Low'},
    { id:2, title: "complete days 2 tasks", completed: true, priority: 'High'},
    { id:3, title: "review project proposal", completed: false, priority: 'Medium'}
  ];

  onToggleComplete(taskId: number) {
    console.log('Parent received id:', taskId);
    console.log('Current tasks:', this.tasks);
  const task = this.tasks.find(t => t.id === taskId);
  if (task) {
    task.completed = !task.completed;
    // visualize change  in task completion status in the console for debugging
    console.log(`Task with ID ${taskId} completion status toggled to ${task.completed}`);
    }
  }
  addTask() {
    if (this.newTaskTitle.trim() === '') return; // ignore empty input
    this.tasks.push({
      id: this.tasks.length + 1,
      title: this.newTaskTitle,
      completed: false,
      priority: this.newTaskPriority
    });
    this.newTaskTitle = ''; // clear the input box after adding
    this.newTaskPriority = 'Low'; // reset the priority dropdown after adding
  }
}

