import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { DownloadList } from './download-list/download-list';
import { FeedbackList } from './feedback-list/feedback-list';
import { RecipeList } from './recipe-list/recipe-list';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { UserList } from './user-list/user-list';

const routes: Routes = [
  //http://localhost:4200/admin -- ithaan Base URL
  {
    path:"",component:Dashboard,title:"Admin-Dashboard"
  },
  //http://localhost:4200/admin/downloads
  {
    path:"downloads",component:DownloadList,title:"Admin-Downloads"
  },
  //http://localhost:4200/admin/feedback-lists
  {
    path:"feedbacks",component:FeedbackList,title:"Admin-Feedbacks"
  },
  //http://localhost:4200/admin/recipes
  {
    path:"recipes",component:RecipeList,title:"Admin-Recipes"
  },
  //http://localhost:4200/admin/recipes-add
  {
    path:"recipes-add",component:ManageRecipe,title:"Admin-Add Recipes"
  },
  //http://localhost:4200/admin/recipes/id
  {
    path:"recipes/:id",component:ManageRecipe,title:"Admin-Update Recipes"
  },
  //http://localhost:4200/admin/users
  {
    path:"users",component:UserList,title:"Admin-Users List"
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
