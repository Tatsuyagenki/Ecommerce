import { Component } from '@angular/core';
import { TabsModule } from 'primeng/tabs'
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card'
import { ButtonModule } from 'primeng/button';


@Component({
  standalone: true,
  selector: 'app-home',
  imports: [TabsModule, CommonModule, CardModule, ButtonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
  
export class HomeComponent {

  public tabs = [
    { id: '0', label: 'Burgers' },
    { id: '1', label: 'Fried Chickens' },
    { id: '2', label: 'Potatos' },
    { id: '3', label: 'Toasts' },
    { id: '4', label: 'Pizzas' },
    { id: '5', label: 'Drinks' },
  ]

  public burgers = [
    { name: 'Beef Cheese Burger', image: 'assets/images/beef-cheese-burger.jpg', price: 8500 },
    { name: 'Chicken Burger', image: 'assets/images/chicken-burger.jpg', price: 6500 },
    { name: 'Fish Tuna Burger', image: 'assets/images/fish-tuna-burger.jpg', price: 10000 },
    { name: 'Veggie Delight Burger', image: 'assets/images/veggie-burger.jpg', price: 6000 },
    { name: 'Spicy Hot Burger', image: 'assets/images/spicy-hot-burger.jpg', price: 7000 },
    { name: 'Double Cheese Burger', image: 'assets/images/double-cheese-burger.jpg', price: 9000 },
  ];

}
