import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MainService {
  constructor() {}

  // product quantity in the cart
  public totalQuantity = signal(0);

  // selected items signal
  public cardItems = signal<any[]>([]);

  increment() {
    this.totalQuantity.update((value) => value + 1);
  }

  decrement() {
    this.totalQuantity.update((value) => (value > 0 ? value - 1 : 0));
  }

  reset() {
    this.totalQuantity.set(0);
    this.cardItems.set([]);
  }

  addItem(item: any) {
    this.cardItems.update((items) => [...items, item]);
    this.increment();
  }

  removeItem(item: any) {
    this.cardItems.update((items) => items.filter((i) => i.name !== item.name));
    this.decrement();
  }

  getCartItems() {
    return this.cardItems;
  }

  getTabs() {
    return [
      { id: '0', label: 'Burgers' },
      { id: '1', label: 'Fried Chickens' },
      { id: '2', label: 'Potatos' },
      { id: '3', label: 'Toasts' },
      { id: '4', label: 'Pizzas' },
      { id: '5', label: 'Drinks' },
    ];
  }

  getBurgers() {
    return [
      {
        name: 'Beef Cheese Burger',
        image: 'assets/images/burgers/beef-cheese-burger.jpg',
        price: 8500,
      },
      {
        name: 'Chicken Burger',
        image: 'assets/images/burgers/chicken-burger.jpg',
        price: 6500,
      },
      {
        name: 'Fish Tuna Burger',
        image: 'assets/images/burgers/fish-tuna-burger.jpg',
        price: 10000,
      },
      {
        name: 'Veggie Delight Burger',
        image: 'assets/images/burgers/veggie-burger.jpg',
        price: 6000,
      },
      {
        name: 'Spicy Hot Burger',
        image: 'assets/images/burgers/spicy-hot-burger.jpg',
        price: 7000,
      },
      {
        name: 'Double Cheese Burger',
        image: 'assets/images/burgers/double-cheese-burger.jpg',
        price: 9000,
      },
    ];
  }

  getFriedChicken() {
    return [
      {
        name: 'Simple Fried Chicken',
        image: 'assets/images/fried-chickens/fries-chicken-isolated.jpg',
        price: 3800,
      },
      {
        name: 'Mala Fried Chicken',
        image: 'assets/images/fried-chickens/mala_fried_chicken.jpg',
        price: 5000,
      },
      {
        name: 'Cheese Fried Chicken',
        image: 'assets/images/fried-chickens/fries-chicken-isolated.jpg',
        price: 3800,
      },
      {
        name: 'Mala Fried Chicken',
        image: 'assets/images/fried-chickens/mala_fried_chicken.jpg',
        price: 5000,
      },
      {
        name: 'Mala Fried Chicken',
        image: 'assets/images/fried-chickens/fries-chicken-isolated.jpg',
        price: 5000,
      },
      {
        name: 'Double Fried Chicken',
        image: 'assets/images/fried-chickens/mala_fried_chicken.jpg',
        price: 15800,
      },
    ];
  }

  getPotatos() {
    return [
      {
        name: 'French Fried',
        image: 'assets/images/potatos/french-fries.jpg',
        price: 3000,
      },
      {
        name: 'Cheese Potatos',
        image: 'assets/images/potatos/french-fries.jpg',
        price: 5000,
      },
      {
        name: 'Mala Potatos',
        image: 'assets/images/potatos/french-fries.jpg',
        price: 4000,
      },
      {
        name: 'Spicy Fried',
        image: 'assets/images/potatos/french-fries.jpg',
        price: 4000,
      },
      {
        name: 'Simple Fried',
        image: 'assets/images/potatos/french-fries.jpg',
        price: 5000,
      },
      {
        name: 'Korean Fried',
        image: 'assets/images/potatos/french-fries.jpg',
        price: 10000,
      },
    ];
  }

  getToasts() {
    return [
      {
        name: 'Simple Toasts',
        image: 'assets/images/toasts/sandwish_tomatos_cheese.jpg',
        price: 4000,
      },
      {
        name: 'Spicy Toasts',
        image: 'assets/images/toasts/sandwish_tomatos_cheese.jpg',
        price: 5000,
      },
      {
        name: 'Pork Curry Toasts',
        image: 'assets/images/toasts/sandwish_tomatos_cheese.jpg',
        price: 9000,
      },
      {
        name: 'Meat Curry Toasts',
        image: 'assets/images/toasts/sandwish_tomatos_cheese.jpg',
        price: 10000,
      },
      {
        name: 'Butter Toasts',
        image: 'assets/images/toasts/sandwish_tomatos_cheese.jpg',
        price: 9000,
      },
      {
        name: 'Strawberry Toasts',
        image: 'assets/images/toasts/sandwish_tomatos_cheese.jpg',
        price: 9000,
      },
    ];
  }

  getPizzas() {
    return [
      {
        name: 'Simple Pizza',
        image: 'assets/images/pizzas/pizza.jpg',
        price: 9000,
      },
      {
        name: 'Spicy Pizza',
        image: 'assets/images/pizzas/pizza.jpg',
        price: 7000,
      },
      {
        name: 'Pork Curry Pizza',
        image: 'assets/images/pizzas/pizza.jpg',
        price: 18000,
      },
      {
        name: 'Meat Curry Pizza',
        image: 'assets/images/pizzas/pizza.jpg',
        price: 30000,
      },
      {
        name: 'chicken pizza',
        image: 'assets/images/pizzas/pizza.jpg',
        price: 19000,
      },
      {
        name: 'Double Cheese Pizza',
        image: 'assets/images/pizzas/pizza.jpg',
        price: 22000,
      },
    ];
  }

  getDrinks() {
    return [
      {
        name: 'Orange Juice',
        image: 'assets/images/drinks/juice.jpg',
        price: 5000,
      },
      {
        name: 'Strawberry Juice',
        image: 'assets/images/drinks/juice.jpg',
        price: 5000,
      },
      {
        name: 'Lemon Juice',
        image: 'assets/images/drinks/juice.jpg',
        price: 5000,
      },
      {
        name: 'Blueberry Juice',
        image: 'assets/images/drinks/juice.jpg',
        price: 8000,
      },
      {
        name: 'Lychee Juice',
        image: 'assets/images/drinks/juice.jpg',
        price: 7000,
      },
      {
        name: 'Kiwee Juice',
        image: 'assets/images/drinks/juice.jpg',
        price: 7000,
      },
    ];
  }
}
