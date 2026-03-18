import { Component, signal, ApplicationConfig } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { BASE_PATH_STARGATEAPI } from './stargateApi/tokens';
import { SearchBar } from './search-bar/search-bar';
import { NavBar } from './nav-bar/nav-bar';
import { AstronautDuty } from './astronaut-duty/astronaut-duty';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    {
      provide: BASE_PATH_STARGATEAPI,
      useValue: 'http://localhost:5204'
    }
  ]
}

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchBar, NavBar, AstronautDuty],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  protected readonly title = signal('stargateUI');
}
