import { Routes } from '@angular/router';
import { BeautyServices } from './beauty-services/beauty-services';
import { TailoringServices } from './tailoring-services/tailoring-services';
import { Showcases } from './showcases/showcases';
import { ContactUs } from './contact-us/contact-us';
import { Home } from './home/home';
import { PageNotFound } from './page-not-found/page-not-found';
import { Appointments } from './appointments/appointments';

export const routes: Routes = [
    {path: '', redirectTo: 'Home', pathMatch: 'full' },
    {path:'Home',component:Home},
    {path:'beauty_services',component:BeautyServices},
    {path:'tailoring_services',component:TailoringServices},
    {path:'showcases',component:Showcases},
    {path:'appointments',component:Appointments},
    {path:'contact_us',component:ContactUs},
    {path:'**',component:PageNotFound}

];
