import { Component, inject, OnInit } from '@angular/core';
import { TabsModule } from 'primeng/tabs'
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card'
import { ButtonModule } from 'primeng/button';
import { MainService } from '../../service/main.service';


@Component({
  standalone: true,
  selector: 'app-home',
  imports: [TabsModule, CommonModule, CardModule, ButtonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
  
export class HomeComponent implements OnInit {

  public tabs: any[] = [];
  public burgers: any[] = [];
  public friedChickens: any[] = [];
  public potatos: any[] = [];
  public toasts: any[] = [];
  public pizzas: any[] = [];
  public drinks: any[] = [];

  #mainService = inject(MainService);

  public addToCart(menu: any) {
    this.#mainService.addItem(menu);
  }

  public removeFromCart(menu: any) { 
    this.#mainService.removeItem(menu);
  }
  
  initSubscribe() {
    this.tabs = this.#mainService.getTabs();
    this.burgers = this.#mainService.getBurgers();
    this.friedChickens = this.#mainService.getFriedChicken();
    this.potatos = this.#mainService.getPotatos();
    this.toasts = this.#mainService.getToasts();
    this.pizzas = this.#mainService.getPizzas();
    this.drinks = this.#mainService.getDrinks();
 }

  ngOnInit(): void {
    this.initSubscribe();
  }
}
