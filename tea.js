import { Drink } from './Drink.js';

export class Tea extends Drink {
  constructor(name, size, price, temperature, teaLeafType, hasSugar) {
    super(name, size, price, temperature);
    this.teaLeafType = teaLeafType;
    this.hasSugar = hasSugar;
  }

  getInfo() {
    const sugarInfo = this.hasSugar ? 'с сахаром' : 'без сахара';
    return `${super.getInfo()} | Сорт: ${this.teaLeafType} | Дополнительно: ${sugarInfo}`;
  }

  serve() {
    console.log(`Завариваем листья (${this.teaLeafType})...`);
    this.setTemperature(80);
    super.serve();
  }
}
