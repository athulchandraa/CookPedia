import { authGuard } from './guards/auth-guard';
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Recipes } from './recipes/recipes';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Login } from './login/login';
import { Register } from './register/register';
import { Profile } from './profile/profile';
import { Collection } from './collection/collection';
import { View } from './view/view';
import { Pnf } from './pnf/pnf';

export const routes: Routes = [

    //For LazyLoading - ivde admin nu vendi 
    {
        path:'admin',loadChildren:()=>import('./admin/admin-module').then(module=>module.AdminModule)
    },

    //Normal Routing ivde nadakkunnu

    {
        path:"",component:Home,title:"Home"
    },
    {
        path:"recipes",component:Recipes,title:"Recipes"
    },
    {
        path:"about",component:About,title:"About"
    },
    {
        path:"contact",component:Contact,title:"Contact"
    },
    {
        path:"login",component:Login,title:"Login"
    },
    {
        path:"register",component:Register,title:"Register"
    },
    {
        path:"profile",canActivate:[authGuard],component:Profile,title:"Profile"
    },
    {
        path:"recipes/save",canActivate:[authGuard],component:Collection,title:"Collection"
    },
    {
        path:"recipes/:id",canActivate:[authGuard],component:View,title:"View Recipes"
    },
    {
        path:"**",component:Pnf,title:"Page not Found"
    }
];
