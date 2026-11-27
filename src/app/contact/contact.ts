import { Component, inject } from '@angular/core';
import { Api } from '../services/api';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  imports: [Header,Footer,FormsModule],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  api=inject(Api)
  name:string=""
  email:string=""
  message:string=""

  submitFeedback(form:NgForm){
    this.api.saveFeedbackAPI({
      name:this.name,message:this.message,email:this.email
    }).subscribe((res:any)=>{

      alert("Thank you for the feedback")
      console.log(res);
      form.reset()
    })
  }
}
