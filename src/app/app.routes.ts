import { Routes } from '@angular/router';
import { HOME_ROUTES } from './home/home.routes';
import { USERS_ROUTES } from './users/users.routes';

export const routes: Routes = [
  { path: 'users', children: USERS_ROUTES },
  { path: 'home', children: HOME_ROUTES }
];
