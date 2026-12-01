import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ShoppingService } from '../../services/shopping-service';
import { CommonModule} from '@angular/common';

@Component({
  imports: [RouterLink, CommonModule],
  selector: 'app-products',
  styleUrl: './products.scss',
  templateUrl: './products.html',
})
export class Products {//implements OnInit {

  products = signal([
    {id: 1, name: 'Laptop', price: 2000},
    {id: 2, name: 'Smartphone', price: 500},
    {id: 3, name: 'Headphones', price: 100},
    {id: 4, name: 'Smart Watch', price: 200},
    {id: 5, name: 'Camera', price: 1000},
    {id: 6, name: 'Keyboard', price: 100},
  ])

  /*protected shoppingService = inject(ShoppingService);

  addProducts(){
    this.shoppingService.addToCart();
  }

  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);

  // passing the route parameter using navigate()
  //viewDetails(productId:number){
  //  this.router.navigate(['/pages/product-details', productId]);
    //console.log(productId);
  //}

  // reading query parameters using routerLink
  ngOnInit(): void {
    //this.activatedRoute.queryParamMap.subscribe(params => {
    //  const category = params.get('category');
    //  const sort = params.get('sort');

    //  console.log(category);
    //  console.log(sort);     
    }

  // pass query parameters using navigate()
  viewDetails(category:string){
    this.router.navigate(['/pages/products'], {queryParams:{
      category : category
    }});
    console.log(category);
  }*/
}
