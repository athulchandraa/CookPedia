import { Component, signal } from '@angular/core';
import { RecipeModel } from '../models/recipeModel';

@Component({
  selector: 'app-manage-recipe',
  standalone: false,
  styleUrl: './manage-recipe.css',
  templateUrl: './manage-recipe.html',
})
export class ManageRecipe {
  recipeDetails=signal(<RecipeModel>({}))

  instructionArray:any=[]
  ingredientsArray:any=[]
  mealArray:any=[]

  addIngredients(ingredientsInput:HTMLTextAreaElement){
    if(ingredientsInput.value){
      this.ingredientsArray.push(ingredientsInput.value)
      ingredientsInput.value=""
    }
  }

  addInstruction(instructionInput:HTMLTextAreaElement){
    if(instructionInput.value){
      this.instructionArray.push(instructionInput.value)
      instructionInput.value=""
    }
  }
  
  addMealType(mealInput:HTMLTextAreaElement){
    if(mealInput.value){
      this.mealArray.push(mealInput.value)
      mealInput.value=""
    }
  }
}
