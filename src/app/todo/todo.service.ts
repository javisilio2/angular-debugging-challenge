import { Injectable } from '@angular/core';

@Injectable()
export class TodoService {
  private todos: string[] = [];
  private object: {id: string}[] = [];


  getTodos() {
    return this.todos;
  }

  addTodo(newTodo: string) {
    this.todos.push(this.object[0].id || newTodo);
  }
}
