import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Contact } from './contact/contact';
import { About } from './about/about';
import { Login } from './login/login';
import { Profile } from './profile/profile';
import { Register } from './register/register';

const routes: Routes = [
  {path:'',redirectTo:'/home',pathMatch:'full'},
  {path:'home',component:Home},
  {path:'contact',component:Contact},
  {path:'about',component:About},
  {path:'login',component:Login},
  {path:'profile',component:Profile},
  {path:'register',component:Register}
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }




