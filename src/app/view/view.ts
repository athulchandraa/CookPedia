import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Api } from '../services/api';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'
import { AsyncPipe, JsonPipe } from '@angular/common';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

@Component({

  // ivde JsonPipe njan delete cheythittund incase error vannal atharikkum preshnam
  imports: [AsyncPipe, Header, Footer, RouterLink],
  selector: 'app-view',
  styleUrl: './view.css',
  templateUrl: './view.html',
})
export class View {

  route=inject(ActivatedRoute)
  recipeId=this.route.snapshot.params['id']
  api=inject(Api)
  recipe=this.api.viewRecipeAPI(this.recipeId)
  relatedRecipes:any=signal([])
  router=inject(Router)

    ngOnInit(){
      this.recipe.subscribe((res:any)=>{
        this.getAllRelatedRecipes(this.recipeId,res.cuisine)
      })
  }


  getAllRelatedRecipes(id:string,cuisine:string){
    this.api.relatedRecipeAPI(id,cuisine).subscribe((res:any)=>{
      this.relatedRecipes.set(res)
      console.log(this.relatedRecipes());
      
    })
  }

  viewRelatedRecipe(id:string,cuisine:string){
    this.recipe=this.api.viewRecipeAPI(id)
    this.getAllRelatedRecipes(id,cuisine)

    //NAVIGATION
    this.router.navigateByUrl(`/recipes/${id}`)
  }


  saveRecipe(){
    this.recipe.subscribe((res:any)=>{
      console.log(res._id,res.name,res.image);
      this.addToCollection(res._id,res.name,res.image)
    })
  }

  addToCollection(id:string,name:string,image:string){
    console.log(id,name,image);
    
    this.api.saveRecipeCollectionAPI(id,{name,image}).subscribe({
      next:(res:any)=>{
        alert(`${res.name} has successfully added to your collection`)
      },error(res:any){
        console.log(res);
      }
    })
  }

  downloadRecipe(){
    this.recipe.subscribe((res:any)=>{
      this.addToDwonloadList(res._id,res)
    })
  }

  addToDwonloadList(id:string,recipe:any){

    this.api.downloadRecipeAPI(id,{name:recipe.name,image:recipe.image,cuisine:recipe.cuisine}).subscribe((res:any)=>{
      console.log(res);

      //Generate PDF
      
      this.generatePdf(recipe)
      
    })

  }

  generatePdf(recipe:any){

      let pdf=new jsPDF()

      let titleRow=[["Name","Cuisine","Ingredients","Calories","Servings"]]
      let bodyRow=[[recipe.name,recipe.cuisine,recipe.ingredients,recipe.caloriesPerServing,recipe.
      servings]] 

      autoTable(pdf,{
        head:titleRow,body:bodyRow
      })
      pdf.save(`${recipe.name}.pdf`)

}




}
