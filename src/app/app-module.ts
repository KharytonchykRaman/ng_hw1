import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { SteamDB } from './steam-db/steam-db';
import { Ozon } from './ozon/ozon';
import { Behance } from './behance/behance';
import { BehanceSecond } from './behance-second/behance-second';

@NgModule({
  declarations: [
    App,
    SteamDB,
    Ozon,
    Behance,
    BehanceSecond
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
  ],
  bootstrap: [App]
})
export class AppModule { }
