import { Header } from './../header/header';
import { Footer } from './../footer/footer';
import { Component, inject, signal } from '@angular/core';
import { Api } from '../services/api';
import { AsyncPipe } from '@angular/common';
import { AdminRoutingModule } from '../admin/admin-routing-module';

@Component({
  imports: [Footer, Header, AsyncPipe, AdminRoutingModule],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  api=inject(Api)
  userDownloadList=this.api.getDownloadRecipeAPI()
  username:string=""
  userId:string=""
  imageURL:any=signal("https://cdn-icons-png.flaticon.com/512/3177/3177440.png")

  ngOnInit(){
    if(sessionStorage.getItem("user")){
      const user=JSON.parse(sessionStorage.getItem("user") || "")
      this.username=user.name
      this.userId=user._id
      //Getting Image
      if(user.picture){
        console.log(user.picture);
        
        if(user.picture.startsWith("Image-")){
          user.picture && this.imageURL.set(`${this.api.server_url}/uploads/${user.picture}`)
        }else{
          this.imageURL.set(user.picture)
        }
      }
    }
  }

  handleUploadImage(event:Event){

    const input=event.target as HTMLInputElement
    // console.log(input.files);
    if(input.files && input.files.length>0){
      const uploadFiles=input.files[0]
      console.log(uploadFiles);
      const reqBody=new FormData()
      reqBody.append("picture",uploadFiles)

      this.api.editUserImageAPI(this.userId,reqBody).subscribe((res:any)=>{
        alert("User Profile Updated Successfully")
        sessionStorage.setItem("user",JSON.stringify(res))
        this.imageURL.set(`${this.api.server_url}/uploads/${res.picture}`)
      })
      
    }    

  }
}
