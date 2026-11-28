import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Api } from '../services/api';
import { jsPDF } from 'jspdf'
import { autoTable } from 'jspdf-autotable'

@Component({
  imports: [],
  selector: 'app-view',
  styleUrl: './view.css',
  templateUrl: './view.html',
})
export class View {

  route=inject(ActivatedRoute)
  recipeId=this.route.snapshot.params['id']
  api=inject(Api)
  recipe=this.api.viewRecipeAPI(this.recipeId)
  // relatedRecipes:any=signal([])
  router=inject(Router)


  // ngOnInit(){
  //   this.recipe.subscribe((res:any)=>{
      
  //   })
  // }


  saveRecipe(){
    this.recipe.subscribe((res:any)=>{
      console.log(res);

    })
  }

  addToCollection(id:string,name:string,image:string){
    this.api.saveRecipeCollectionAPI(id,{name,image}).subscribe({
      next:(res:any)=>{
        alert(`${res.name} has successfully added to your collection`)
      },error(res:any){
        console.log(res.error);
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
      alert("Pdf On the Way")
      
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
