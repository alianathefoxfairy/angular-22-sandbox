import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { Products } from '../products/products';
import { Lifecycle } from '../lifecycle/lifecycle';

@Component({
  imports: [Lifecycle],
  selector: 'app-performance-optimization',
  styleUrl: './performance-optimization.scss',
  templateUrl: './performance-optimization.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PerformanceOptimization {
  // @for ControlFlow block with track
  users = signal([
    {id: 1, name: 'John'},
    {id: 2, name: 'Bob'},
    {id: 3, name: 'Peter'}
  ])

  addUser() {
    this.users.update(users => [
      {id: 4, name:'Mike'},
      ...users    // Keeps existing users in the list
    ])
  }

  // Signals and Computed Values
  count = signal(1)
  doubleCount = computed(()=> this.count()*2)

  // Avoid unnecessary computations
  products = signal<any[]>([
    {id: 1, name: 'Laptop', price: 2000},
    {id: 2, name: 'Mobile', price: 500},
    {id: 3, name: 'Headphones', price: 100},
  ])

 //calculateTotal() {
  //  this.products().reduce((sum, product)=> sum + product.price, 0)
  //}

  total = computed(() =>
    this.products().reduce((sum, product) => sum+product.price, 0)
  )
}
