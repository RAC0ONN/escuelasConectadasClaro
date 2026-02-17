import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Welcome } from './welcome/welcome';
import { Teacher } from './teacher/teacher';
import { IntroSceneComponent } from './intro-scene/intro-scene';
import { FirstScene } from './first-scene/first-scene';
import { SecondScene } from './second-scene/second-scene';
import { ThirdScene } from './third-scene/third-scene';
import { Api } from './api/api';

@NgModule({
  declarations: [
    App,
    Welcome,
    Teacher,
    FirstScene,
    SecondScene,
    Api,


  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    IntroSceneComponent,

  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
