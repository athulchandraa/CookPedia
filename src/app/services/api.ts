import { HttpClient } from '@angular/common/http';
import { inject, Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
    providedIn:'root'
})
export class Api {
    server_url:string="http://localhost:3000"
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
}
