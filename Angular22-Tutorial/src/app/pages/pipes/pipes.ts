import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { PostService } from '../../services/post-service';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { RolePipe } from '../../pipes/role-pipe';

@Component({
  imports: [CommonModule, TruncatePipe, RolePipe],
  selector: 'app-pipes',
  styleUrl: './pipes.scss',
  templateUrl: './pipes.html',
})
export class Pipes {
  constructor(){
    //this.user = null
  }

  // Cuistom pipe - truncate
  description = signal('Angular 22 introduces many modern features that make Angular development simpler and more efficient.')
  employees = [
    {id: 1, name: 'Saanvi', role: 'developer'},
    {id: 2, name: 'Jason', role: 'support'},
    {id: 3, name: 'Bob', role: 'accounting'}
  ]
  
  // Async Pipe
  public postService = inject(PostService);
  posts = this.postService.getPost();

  // Currency Pipe
  price = 1999;

  // Date Pipe
  today = new Date();

  // Decimal Pipe
  dec = 150.3456;

  // I18nPlural Pipes
  items = 2;

  // I18nSelect Pipe
  gender = 'man'

  // JSON Pipe
  user : {name:string; age:number; email:string} | null = {
    name : 'Saanvi',
    age : 20,
    email : 'saanvi@gmail.com'
  }

  // Keyvalue Pipe
  newUser = {
    name : 'Saanvi',
    age : 20,
    email : 'saanvi@gmail.com',
    job : 'Developer',
    location : 'India'
  }

  // Lowercase Pipe
  newTitle = 'NEW COURSE TITLE'

  // Percent Pipe
  discount = 0.25

  // Slice Pipe
  courses = ['Angular 22', 'Angular 21', 'Angular 20', 'Angular 19']

  // Titlecase Pipe
  courseTitle = 'angular 22 course'

  // Uppercase Pipe
  title = 'angular22 course'

  // Signal with Pipes
  cost = signal(4999)
  quantity = signal(2)
  total = computed(()=> this.cost() * this.quantity())

  // Pure pipes run when a relevant change has been detected,
  // Impure pipes run during every change even when its input hasn't changed and can affect performance
}
