import { afterEveryRender, afterNextRender, Component, DestroyRef, inject, input, OnChanges, OnInit, signal, SimpleChanges } from '@angular/core';
import { Eager } from '../eager/eager';
import { Onpush } from '../onpush/onpush';

@Component({
  imports: [Eager, Onpush],
  selector: 'app-lifecycle',
  styleUrl: './lifecycle.scss',
  templateUrl: './lifecycle.html',
})
export class Lifecycle implements OnChanges, OnInit{
  constructor(){
    console.log('1. Inside constructor');

    // afterNextRender and afterEveryRender (not actual hooks)
    afterNextRender(()=>{
      console.log('First render completed');
    })

    afterEveryRender(()=>{
      console.log('Angular render completed');
    })
  }

  counter = signal(0)
  name = input('')

  // Hook 1: ngOnChanges
  ngOnChanges(changes: SimpleChanges): void {
    console.log('Hook 1: ngOnChanges called', changes['name']);
  }

  // Hook 2: ngOnInit
  ngOnInit(): void {
    console.log('Hook 2: ngOnInit called.');
  }

  // Hook 3: ngDoCheck
  ngDoCheck(): void {
    console.log('Hook 3: ngDoCheck called.');
  }

  // Hook 4: ngAfterContentInit
  ngAfterContentInit(): void {
    console.log('Hook 4: ngAfterContentInit called.');
  }

  // Hook 5: ngAfterContentChecked
  ngAfterContentChecked(): void {
    console.log('Hook 5: ngAfterContentChecked called.');
  }

  // Hook 6: ngAfterViewInit
  ngAfterViewInit(): void {
    console.log('Hook 6: ngAfterViewInit called.');
  }

  // Hook 7: ngAfterViewChecked
  ngAfterViewChecked(): void {
    console.log('Hook 7: ngAfterViewChecked called.');
  }

  // Hook 8: ngOnDestroy
  ngOnDestroy(): void {
    console.log('Hook 8: ngOnDestroy called.');
  }
  // Or for modern Angular cleanup outside the lifecycle:
  //private destroyRef = inject(DestroyRef)
  //constructor(){
  //  this.destroyRef.onDestroy(()=> {
  //    console.log('Component has been destroyed');      
  //  })
  //}
}
