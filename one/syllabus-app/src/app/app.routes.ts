import { Routes } from '@angular/router';
import { Os } from './components/os/os';
import { Dbms } from './components/dbms/dbms';

export const routes: Routes = [
  { path: 'os', component: Os  },
  { path: 'dbms', component: Dbms },
  { path: '', redirectTo: '/os', pathMatch: 'full' } // Default page
];