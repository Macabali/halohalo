import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { EmplistComponent } from './emplist/emplist.component';
import { AboutComponent } from './about/about.component';
import { ProductComponent } from './product/product.component';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';

const routes: Routes = [
  { path: '', component: HomeComponent }, // Default route
  { path: 'emplist', component: EmplistComponent }, // Employee List route
  { path: 'about', component: AboutComponent }, // About page route
  { path: 'product', component: ProductComponent }, // Product/Services page route
  { path: '**', component: PagenotfoundComponent } // Catch-all route for undefined routes
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
