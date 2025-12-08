
import { Routes } from '@angular/router';
import { UserDetail } from './user-detail/user-detail';
import { Users } from './users';


export const USERS_ROUTES: Routes = [
  { path: 'profile', component: UserDetail },
  { path: '', component: Users }
];