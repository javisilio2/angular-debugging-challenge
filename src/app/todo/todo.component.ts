import { Component } from '@angular/core';
import { TodoService } from './todo.service';
import { FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.css']
})
export class TodoComponent {

  todos: string[] = [];
  todoForm = new FormGroup({
    newTodo: new FormControl('')
  })

  constructor(private todoService: TodoService) { }

  ngOnInit() {
    this.todos = this.todoService.getTodos();
  }

  addTodo() {
    this.todoService.addTodo(this.todoForm.get('newTodo')?.value || '');
    this.todoForm.get('newTodo')?.setValue('');
  }
}
