import { Drink } from './Drink.js';

export class Lemonade extends Drink {
  constructor(name, size, price, temperature, fruitFlavor, isSparkling) {
    super(name, size, price, temperature);
    this.fruitFlavor = fruitFlavor;
    this.isSparkling = isSparkling;
  }

  getInfo() {
    const gasInfo = this.isSparkling ? 'газированный' : 'без газа';
    return `${super.getInfo()} | Вкус: ${this.fruitFlavor} | Тип: ${gasInfo}`;
  }

  serve() {
    console.log(`Смешиваем сироп (${this.fruitFlavor}) и добавляем лёд...`);
    this.setTemperature(6);
    super.serve();
  }
}
