import { Api } from './../services/api';
import { Footer } from '../footer/footer';
import { Header } from './../header/header';
import { Component, inject, signal } from '@angular/core';
import { SearchPipe } from '../pipes/search-pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { Router } from '@angular/router';

@Component({
  imports: [Header,Footer,SearchPipe,FormsModule,NgxPaginationModule],
  selector: 'app-recipes',
  styleUrl: './recipes.css',
  templateUrl: './recipes.html',
})
export class Recipes {
  api=inject(Api)
  allRecipes:any=signal([])
  dummyAllRecipe:any[]=[]
  cuisineArray:any=signal([])
  mealArray:any=signal([])
  searchKey:string=""
  p: number = 1;
  route=inject(Router)

  ngOnInit(){
    this.getAllRecipes()
  }

  getAllRecipes(){
    this.api.getAllRecipesAPi().subscribe((res:any)=>{
      this.allRecipes.set(res)
      this.dummyAllRecipe=res
      console.log(this.allRecipes());
      const dummyCuisineArray=res.map((item:any)=>item.cuisine)
      dummyCuisineArray.forEach((item:any)=>{
        !this.cuisineArray().includes(item) && this.cuisineArray().push(item)
      })
      console.log(this.cuisineArray());

      // Meal

      const dummyMealArray=res.map((item:any)=>item.mealType).flat(1)
      dummyMealArray.forEach((item:any)=>{
        !this.mealArray().includes(item) && this.mealArray().push(item)
      })
      console.log(this.mealArray());
      
      
    })
  }

  filterRecipe(key:string,value:string){
    this.allRecipes.set(this.dummyAllRecipe.filter((item:any)=>item[key]==value))
  }

  viewRecipe(recipeid:string){
    if(sessionStorage.getItem("token")){
      this.route.navigateByUrl(`recipes/${recipeid}`)

    }else{
      alert("Please login to access More...")
      this.route.navigateByUrl('/login')
    }
  }


}
