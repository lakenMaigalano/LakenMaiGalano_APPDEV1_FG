import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  searchText: string = '';
  cart: any[] = [];

  products = [
    { id: 1, name: "Run Star Hike Platform",  price: 4595, stock:2 },
    { id: 2, name: "Old Skool Black/White",  price: 3595, stock: 5},
    { id: 3, name: "Sk8-Hi",  price: 5498, stock:0 },
    { id: 4, name: "Slip-On Checkerboard", price: 3495, stock:4},
    { id: 5, name: "Club C 85 Vintage", price: 3995, stock: 6 },
  ];
  

  get filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  addToCart(product: any) {
    if (product.stock > 0) {
      this.cart.push(product);
      product.stock -= 1; 
      alert(`${product.name} added to cart!`);
    } else {
      alert(`${product.name} is out of stock!`);
    }
  }
}
