import { Api } from './../services/api';
import { Component, inject } from '@angular/core';
import { Footer } from '../footer/footer';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [Footer,ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  loginForm:FormGroup
  api=inject(Api)
  fb=inject(FormBuilder)
  router=inject(Router)

  constructor(){
    this.loginForm=this.fb.group({
      email:["",[Validators.required,Validators.email]],
      password:["",[Validators.required,Validators.pattern('[a-zA-Z0-9]*')]]
    })
  }

  submitLoginbtn(){
    if(this.loginForm.valid){
      const email=this.loginForm.value.email
      const password=this.loginForm.value.password

      //API CALLING
      this.api.loginAPI({email,password}).subscribe({
        next:(res:any)=>{
          alert("Welcome to CookPedia")
          sessionStorage.setItem("token",res.token)
          sessionStorage.setItem("user",JSON.stringify(res.data))
          if(res.data.role=="user"){
            this.router.navigateByUrl('/')
          }else{
            this.router.navigateByUrl('/admin')
          }
        },error:(reason:any)=>{
          console.log(reason.error);
          
          alert(reason.error.message)
        }
      })
    }else{
      alert("Invalid Form...Please fill Valid Form")
    }
  }

}
