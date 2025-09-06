import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Task } from './todo-list/todo-list.component';

@Injectable({ providedIn: 'root' }) 
export class TodoService {
    readonly apiURL = 'http://localhost:8080/api/tasks';

    constructor(private http: HttpClient) { }

    getAllTasks() { return this.http.get<Task[]>(this.apiURL); }
    createTask(task: Task) { return this.http.post<Task>(this.apiURL, task); }
    updateTask(task: Task) { return this.http.put<Task>(`${this.apiURL}/${task.id}`, task); }
    deleteTask(id: number) { return this.http.delete(`${this.apiURL}/${id}`); }
    getTasksByPriority(priority: string) {
        return this.http.get<Task[]>(`${this.apiURL}/priority/${priority}`);
    }
}
