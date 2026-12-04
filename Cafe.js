export class Cafe {
  constructor(name, location) {
    this.name = name;
    this.location = location;
  }

  getInfo() {
    return `Кафе "${this.name}" (Адрес: ${this.location})`;
  }

  orderDrink(drink) {
    console.log(`Новый заказ в ${this.getInfo()}`);
    console.log(`Состав заказа: ${drink.getInfo()}`);
    drink.serve();
  }
}
