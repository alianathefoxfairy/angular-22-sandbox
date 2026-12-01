import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule, RouterLink],
  selector: 'app-product-details',
  styleUrl: './product-details.scss',
  templateUrl: './product-details.html',
})
export class ProductDetails { //implements OnInit{
  private activatedRoute = inject(ActivatedRoute);

  products = [
    {id: 1, name: 'Laptop', price: 2000, description: 'Powerful laptop for work and entertainment.'},
    {id: 2, name: 'Smartphone', price: 500, description: 'Experience smart technology in your hands.'},
    {id: 3, name: 'Headphones', price: 100, description: 'Enjoy immersive sound quality.'},
    {id: 4, name: 'Smart Watch', price: 200, description: 'Track your daily activities with ease.'},
    {id: 5, name: 'Camera', price: 1000, description: 'Capture your favourite moments.'},
    {id: 6, name: 'Keyboard', price: 100, description: 'A comfortable keyboard for everyday use.'},
  ]

  private routeParams = toSignal(
    this.activatedRoute.paramMap, {initialValue: this.activatedRoute.snapshot.paramMap}
  )
  
  product = computed(() => {
    const id = Number(this.routeParams().get('id'))
    return this.products.find(p => p.id=== id)
  })

  /*ngOnInit(): void {
    //Reading route parameters with routerLinks
    this.activatedRoute.paramMap.subscribe(params => {
      const id = params.get('id');
      //console.log(id);
    })

      // API call to fetch details for give id
  }*/
}
