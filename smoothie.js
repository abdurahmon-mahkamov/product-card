import { Drink } from './Drink.js';

export class Smoothie extends Drink {
  constructor(name, size, price, temperature, base, toppings) {
    super(name, size, price, temperature);
    this.base = base;
    this.toppings = toppings;
  }

  getInfo() {
    return `${super.getInfo()} | Основа: ${this.base} | Топпинги: ${this.toppings.join(', ')}`;
  }

  serve() {
    console.log(`Взбиваем в блендере (${this.base} + ${this.toppings.join(', ')})...`);
    this.setTemperature(8);
    super.serve();
  }
}

