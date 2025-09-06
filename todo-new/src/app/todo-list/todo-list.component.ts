import { Component, OnInit } from '@angular/core';
import { TodoService } from '../todo.service';

@Component({
  selector: 'app-todo-list',
  imports: [],
  templateUrl: './todo-list.component.html',
  styleUrl: './todo-list.component.css'
})
export class TodoListComponent implements OnInit{

   tasks: Task[] = [];
    newTask: Task = { taskDesc: '', priority: 'Low', timestamp: '', markethisTask: false };

    constructor(private todoService: TodoService) {}

    ngOnInit() { this.loadTasks(); }

    loadTasks() { this.todoService.getAllTasks().subscribe(data => this.tasks = data); }
    addTask() {
        this.newTask.timestamp = new Date().toISOString();
        this.todoService.createTask(this.newTask).subscribe(() => this.loadTasks());
    }
    deleteTask(id: number) { this.todoService.deleteTask(id).subscribe(() => this.loadTasks()); }
}

export interface Task {
    id?: number;
    taskDesc: string;
    priority: string;
    timestamp: string;
    markethisTask: boolean;
}

