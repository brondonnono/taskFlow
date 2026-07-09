import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { TaskService } from '../../../core/services/task-service';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule],
  templateUrl: './task-list-component.html',
  styleUrl: './task-list-component.scss',
})
export class TaskListComponent implements OnInit {
  taskService = inject(TaskService);

  ngOnInit() {
    console.log(this.taskService.tasks);
  }
}
