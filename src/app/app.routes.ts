import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Register } from './pages/register/register';
import { Blogs } from './pages/blogs/blogs';
import { Notfound } from './pages/notfound/notfound';
import { Formtest } from './pages/formtest/formtest';
import { Blogdetails } from './pages/blogdetails/blogdetails';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'register', component: Register },
  { path: 'blogs', component: Blogs },
  { path: 'test', component: Formtest },
  {path: "blogs/:id", component: Blogdetails},
  { path: '**', component: Notfound },
];
