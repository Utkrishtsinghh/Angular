import { Routes } from '@angular/router';
import { Header } from './header/header';
import { Contact } from './contact/contact';
import { Aboutus } from './aboutus/aboutus';


export const routes: Routes = [
    {path:'contact' , component: Contact},
    {path:'header', component: Header},
    {path:'aboutus', component: Aboutus}
];
