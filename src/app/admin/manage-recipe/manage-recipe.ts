import { Component, inject, signal } from '@angular/core';
import { RecipeModel } from '../models/recipeModel';
import { Api } from '../../services/api';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-manage-recipe',
  standalone: false,
  styleUrl: './manage-recipe.css',
  templateUrl: './manage-recipe.html',
})
export class ManageRecipe {

  route=inject(ActivatedRoute)
  recipeId=this.route.snapshot.params['id']
  recipeDetails=signal(<RecipeModel>({}))
  router=inject(Router)

  api=inject(Api)
  instructionArray:any=[]
  ingredientsArray:any=[]
  mealArray:any=[]

  ngOnInit(){

    if(this.recipeId){
      this.api.viewRecipeAPI(this.recipeId).subscribe((res:any)=>{
        this.recipeDetails.set(res)
        this.ingredientsArray=this.recipeDetails().ingredients
        this.instructionArray=this.recipeDetails().instructions
        this.mealArray=this.recipeDetails().mealType
      })
    }
    
  }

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

  removeMeal(value:string){
    this.mealArray=this.mealArray.filter((item:string)=>item!=value)
  }

  removeInstruction(value:string){
    this.instructionArray=this.instructionArray.filter((item:string)=>item!=value)
  }

  removeIngredients(value:string){
    this.ingredientsArray=this.ingredientsArray.filter((item:string)=>item!=value)
  }

  //Add Recipe
  addRecipe(){
    this.recipeDetails().ingredients=this.ingredientsArray
    this.recipeDetails().instructions=this.instructionArray
    this.recipeDetails().mealType=this.mealArray

    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=this.recipeDetails()

    if(name && ingredients!.length>0 && instructions!.length>0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length>0){

      //API CALL
      this.api.addRecipeAPI(this.recipeDetails()).subscribe({
        next:(res:any)=>{
          alert("Recipe Added Successfullyy")
          this.router.navigateByUrl('/recipes')
        },error:(reason:any)=>{
          alert(reason.error)
        }
      })

    }else{
      alert("Please fill the form!")
    }
  }

  //Edit Recipe
  UpdateRecipe(){
    this.recipeDetails().ingredients=this.ingredientsArray
    this.recipeDetails().instructions=this.instructionArray
    this.recipeDetails().mealType=this.mealArray

    const{name,ingredients,instructions,prepTimeMinutes,cookTimeMinutes,servings,difficulty,cuisine,caloriesPerServing,image,mealType}=this.recipeDetails()

    if(name && ingredients!.length>0 && instructions!.length>0 && prepTimeMinutes && cookTimeMinutes && servings && difficulty && cuisine && caloriesPerServing && image && mealType!.length>0){

      //API CALL
      this.api.editRecipeAPI(this.recipeId,this.recipeDetails()).subscribe({
        next:(res:any)=>{
          alert("Recipe Edited Successfullyy")
        },error:(reason:any)=>{
          alert(reason.error)
          this.router.navigateByUrl('/recipes')
        }
      })

    }else{
      alert("Please fill the form!")
    }
  }

}
