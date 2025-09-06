

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.services';
import { Task } from './todo.model';


@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  tasks: Task[] = [];
  newTask: Task = { taskDesc: '', priority: 'Low', markethisTask: false };

  constructor(private todoService: TodoService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.todoService.getAllTasks().subscribe(tasks => (this.tasks = tasks));
  }

  addTask(): void {
    this.newTask.timestamp = new Date().toISOString();
    this.todoService.createTask(this.newTask).subscribe(() => {
      this.newTask = { taskDesc: '', priority: 'Low', markethisTask: false };
      this.loadTasks();
    });
  }

  deleteTask(id: number): void {
    this.todoService.deleteTask(id).subscribe(() => this.loadTasks());
  }
}
