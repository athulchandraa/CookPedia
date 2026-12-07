import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { RecipeModel } from '../admin/models/recipeModel';

@Injectable({
    providedIn:'root'
})
export class Api {
    server_url:string="https://cookpedia-backend-3kpa.onrender.com"
    http=inject(HttpClient)

    //http://localhost:3000/all-recipes : get request by recipes & home, when page Loads

    getAllRecipesAPi():Observable<any[]>{
        return this.http.get<any[]>(`${this.server_url}/all-recipes`)
    }

    //http://localhost:3000/feedbacks : Post request by Contact when submit btn clicked

    saveFeedbackAPI(reqBody:any){
        return this.http.post<any[]>(`${this.server_url}/feedbacks`,reqBody)
    }

    //http://localhost:3000/feedbacks : Post request by Register component when Register btn clicked

    registerAPI(reqBody:any){
        return this.http.post<any[]>(`${this.server_url}/register-user`,reqBody)
    }

    //http://localhost:3000/feedbacks : Post request by Login component when Login btn clicked

    loginAPI(reqBody:any){
        return this.http.post<any[]>(`${this.server_url}/login-user`,reqBody)
    }


    //http://localhost:3000/recipe/id : get single recipe details

    getRecipeAPI(recipeId:string):Observable<any>{
        return this.http.get<any[]>(`${this.server_url}/recipe/${recipeId}`)
    }



    //http://localhost:3000/related-recipe/:id?cuisine=Italian : get Related recipe details

    relatedRecipeAPI(recipeId:string,cuisine:string):Observable<any>{
        return this.http.get<any>(`${this.server_url}/related-recipe/${recipeId}?cuisine=${cuisine}`)
    }


    // randum cheyynam

    viewRecipeAPI(recipeId:string):Observable<any>{
        return this.http.get<any>(`${this.server_url}/recipe/${recipeId}`)
    }










    saveRecipeCollectionAPI(recipeId:string,recipe:any){
        return this.http.post(`${this.server_url}/user-collection/${recipeId}`,recipe)
    }

    //Get User Collectiion

    getRecipeCollectionAPI(){
    return this.http.get(`${this.server_url}/user-collection`)
    }


    //Delete Recipe From Collectiion
    deleteRecipeCollectionAPI(id:string){
    return this.http.delete(`${this.server_url}/recipe-delete/${id}`)
    }

    //Download Recipe
    downloadRecipeAPI(id:string,recipe:any){
    return this.http.post(`${this.server_url}/download/${id}`,recipe)
    }


    //When page loads download list of user get
    getDownloadRecipeAPI():Observable<any>{
    return this.http.get(`${this.server_url}/download-list`)
    }



    //Edit User Image
    editUserImageAPI(userId:string,reqBody:any){
    return this.http.put(`${this.server_url}/user/${userId}`,reqBody)
    }


    
    //Get all Users - ADMIN
    getUserListAPI():Observable<any>{
    return this.http.get(`${this.server_url}/get-users`)
    }


    //Get all Feedback - ADMIN
    getFeedbackAPI():Observable<any>{
    return this.http.get(`${this.server_url}/get-all-feedback`)
    }

    //Get all Downloads - ADMIN
    getDownloadListAPI():Observable<any>{
    return this.http.get(`${this.server_url}/get-all-downloads`)
    }

    //Update Feedback Status - ADMIN
    updateFeedbackStatusAPI(id:string,reqBody:any){        
    return this.http.put(`${this.server_url}/feedback/${id}`,reqBody)
    }


    //Get all Approved Feedback - ADMIN
    getApprovedFeedbackAPI():Observable<any>{
    return this.http.get<any>(`${this.server_url}/approved-feedbacks`)
    }

    //Get all Approved Feedback - ADMIN
    addRecipeAPI(recipe:RecipeModel){
    return this.http.post(`${this.server_url}/add-recipe`,recipe)
    }

     //Edit Recipe - ADMIN
    editRecipeAPI(recipeId:string,recipe:RecipeModel){
    return this.http.put(`${this.server_url}/edit-recipe/${recipeId}`,recipe)
    }


    //Delete Recipe - ADMIN
    deleteRecipeAPI(recipeId:string){
    return this.http.delete(`${this.server_url}/delete-recipe/${recipeId}`)
    }
}
