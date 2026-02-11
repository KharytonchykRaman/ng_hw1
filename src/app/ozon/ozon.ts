import { Component } from '@angular/core';
import { months, products } from '../utils/mockedData';
import { randInt } from '../utils/random';

@Component({
  selector: 'app-ozon',
  standalone: false,
  templateUrl: './ozon.html',
  styleUrl: './ozon.css',
})
export class Ozon {
  protected oldPrice: number = randInt(100, 10000);
  protected discount: number = randInt(10, 90);
  protected newPrice: number = Number((this.oldPrice * (1 - this.discount / 100)).toFixed(2));
  protected amount: number = randInt(1, 20);
  protected rating: number = randInt(0, 50) / 10;
  protected reviews: number = randInt(0, 100);
  protected day: number = randInt(1, 28);
  protected month: string = months[randInt(0, months.length - 1)];
  protected product:string = products
}
