export class Drink {
  #temperature;

  constructor(name, size, price, temperature) {
    if (new.target === Drink) {
      throw new Error('Нельзя создать экземпляр абстрактного класса Drink напрямую');
    }

    this.name = name;
    this.size = size;
    this.price = price;
    this.#temperature = temperature;
  }

  getTemperature() {
    return this.#temperature;
  }

  setTemperature(newTemperature) {
    if (typeof newTemperature !== 'number' || newTemperature < -5 || newTemperature > 100) {
      console.log(`[Ошибка] Некорректная температура для напитка "${this.name}": ${newTemperature}°C`);
      return;
    }

    console.log(`[Температура] Изменяем температуру "${this.name}" с ${this.#temperature}°C на ${newTemperature}°C`);
    this.#temperature = newTemperature;
  }

  getInfo() {
    return `Напиток: ${this.name} | Объём: ${this.size} | Цена: ${this.price} ₽ | Температура: ${this.#temperature}°C`;
  }

  #prepare() {
    console.log(`[Приготовление] Готовим "${this.name}" (${this.size})...`);
  }

  serve() {
    this.#prepare();
    console.log(`[Подача] Напиток "${this.name}" готов и подан гостю при температуре ${this.#temperature}°C!\n`);
  }
}
