import { Cafe } from './Cafe.js';
import { Coffee } from './Coffee.js';
import { Tea } from './Tea.js';
import { Lemonade } from './Lemonade.js';
import { Smoothie } from './Smoothie.js';

const myCafe = new Cafe('Кофейный код', 'ул. Ленина, 15');
console.log(myCafe.getInfo());

const cappuccino = new Coffee('Капучино', '300 мл', 250, 65, 'Арабика 100%', 'Овсяное');
const greenTea = new Tea('Сенча', '400 мл', 180, 70, 'Зелёный листовой', false);
const mojito = new Lemonade('Мохито', '500 мл', 220, 15, 'Лайм и мята', true);
const berrySmoothie = new Smoothie('Ягодный микс', '350 мл', 290, 12, 'Йогурт', ['клубника', 'банан', 'семена чиа']);

myCafe.orderDrink(cappuccino);
myCafe.orderDrink(greenTea);
myCafe.orderDrink(mojito);
myCafe.orderDrink(berrySmoothie);
