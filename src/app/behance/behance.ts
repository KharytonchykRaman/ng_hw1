import { Component } from '@angular/core';
import { randInt } from '../utils/random';
import { imageTitles, authors, imgs } from '../utils/mockedData';

@Component({
  selector: 'app-behance',
  standalone: false,
  templateUrl: './behance.html',
  styleUrl: './behance.css',
})
export class Behance {
  protected title: string = imageTitles[randInt(0, imageTitles.length - 1)];
  protected author: string = authors[randInt(0, authors.length - 1)];
  protected likes: number = randInt(0, 10000);
  protected views: number = this.likes * randInt(1, 25);
  protected imgSrc: string = `/imgs/${imgs[randInt(0, imgs.length - 1)]}`;
}
