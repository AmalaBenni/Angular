import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list';
import { ProductFormComponent } from './product-form/product-form';
import { HomeComponent } from './home/home';


export const routes: Routes = [
    {path:'',component:HomeComponent},
  { path: 'products', component: ProductListComponent },
  { path: 'add', component: ProductFormComponent },
  { path: 'edit/:id', component: ProductFormComponent },
  { path: '', redirectTo: 'products', pathMatch: 'full' }
];