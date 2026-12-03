import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { AdminHeader } from './admin-header/admin-header';
import { AdminSidebar } from './admin-sidebar/admin-sidebar';
import { FeedbackList } from './feedback-list/feedback-list';
import { DownloadList } from './download-list/download-list';
import { ManageRecipe } from './manage-recipe/manage-recipe';
import { RecipeList } from './recipe-list/recipe-list';
import { UserList } from './user-list/user-list';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    Dashboard,
    AdminHeader,
    AdminSidebar,
    FeedbackList,
    DownloadList,
    ManageRecipe,
    RecipeList,
    UserList,
  ],
  imports: [CommonModule, AdminRoutingModule, FormsModule],
})
export class AdminModule {}
