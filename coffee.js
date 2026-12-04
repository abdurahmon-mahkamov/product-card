import { Drink } from './Drink.js';

export class Coffee extends Drink {
  constructor(name, size, price, temperature, beanType, milkType) {
    super(name, size, price, temperature);
    this.beanType = beanType;
    this.milkType = milkType;
  }

  getInfo() {
    return `${super.getInfo()} | Зёрна: ${this.beanType} | Молоко: ${this.milkType}`;
  }

  serve() {
    console.log(`Перемалываем зёрна (${this.beanType}) и взбиваем молоко (${this.milkType})...`);
    this.setTemperature(85);
    super.serve();
  }
}
