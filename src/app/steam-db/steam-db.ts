import { Component } from '@angular/core';
import { randInt } from '../utils/random';
import { games } from '../utils/mockedData';

@Component({
  selector: 'app-steam-db',
  standalone: false,
  templateUrl: './steam-db.html',
  styleUrl: './steam-db.css',
})
export class SteamDB {
  protected gameName: string = games[randInt(0, games.length - 1)];
  protected online: number = randInt(0, 1000000);
  protected peakOnline24h: number = this.online + randInt(0, 1000000);
}
