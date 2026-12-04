import { Component, inject, signal } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-recipe-list',
  standalone: false,
  styleUrl: './recipe-list.css',
  templateUrl: './recipe-list.html',
})
export class RecipeList {
  api=inject(Api)

  allRecipes:any=signal([])

  ngOnInit(){
    this.getAllRecipe()
  }

  getAllRecipe(){
    this.api.getAllRecipesAPi().subscribe((res:any)=>{
      this.allRecipes.set(res)
      console.log(this.allRecipes());
    })
  }

    // delete Recipe
  deleteRecipe(recipeId:string){
    if(confirm("Are you Sure want to Delete The Recipe")){
      this.api.deleteRecipeAPI(recipeId).subscribe((res:any)=>{
      alert("Recipe Deleted Successfully")
      this.getAllRecipe()
    })
    }

  }
}
