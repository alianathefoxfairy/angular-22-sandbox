import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { PostService } from '../../services/post-service';

@Component({
  imports: [CommonModule],
  selector: 'app-pipes',
  styleUrl: './pipes.scss',
  templateUrl: './pipes.html',
})
export class Pipes {
  constructor(){
    //this.user = null
  }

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
}
