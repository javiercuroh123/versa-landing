import { Routes } from '@angular/router';
import { HomePage } from './features/home/home-page/home-page';
import { AboutPage } from './features/about/about-page/about-page';
import { ServicesPage } from './features/services/services-page/services-page';
import { IndustriesPage } from './features/industries/industries-page/industries-page';
import { WhatWeDoPage } from './features/what-we-do/what-we-do-page/what-we-do-page';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    component: HomePage,
  },
  {
    path: 'about-us',
    component: AboutPage,
  },
  {
    path: 'services',
    component: ServicesPage,
  },
  {
    path: 'industries',
    component: IndustriesPage,
  },
  {
    path: 'what-we-do',
    component: WhatWeDoPage,
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
