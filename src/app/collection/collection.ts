import { Component, inject, signal } from '@angular/core';
import { Api } from '../services/api';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';

@Component({
  imports: [Header,Footer],
  selector: 'app-collection',
  styleUrl: './collection.css',
  templateUrl: './collection.html',
})
export class Collection {
  api=inject(Api)
  recipeCollection:any=signal([])

  ngOnInit(){
    this.getUsercollection()
  }

  getUsercollection(){
    this.api.getRecipeCollectionAPI().subscribe((res:any)=>{
      this.recipeCollection.set(res)
      console.log(this.recipeCollection());
    })
  }

  deleteRecipe(id:string){
    this.api.deleteRecipeCollectionAPI(id).subscribe((res:any)=>{
      alert(`${res.name} has been Deleted From Collection`)
      this.getUsercollection()
    })
  }
}
