import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
// import { HeaderComp } from './app/header-comp';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));

// bootstrapApplication(HeaderComp, appConfig).catch((err) => console.error(err));
