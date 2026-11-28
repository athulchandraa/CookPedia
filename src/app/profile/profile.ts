import { Component, inject } from '@angular/core';
import { Api } from '../services/api';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  api=inject(Api)
  userDownloadList=this.api.getDownloadRecipeAPI()
  username:string=""
  userId:string=""
  imageURL:string=""

  ngOnInit(){
    if(sessionStorage.getItem("user")){
      const user=JSON.parse(sessionStorage.getItem("user") || "")
      this.username=user.name
      this.userId=user._id
    }
  }
}
