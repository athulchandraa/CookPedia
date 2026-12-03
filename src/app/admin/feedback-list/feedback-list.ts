import { Component, inject, signal } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-feedback-list',
  standalone: false,
  styleUrl: './feedback-list.css',
  templateUrl: './feedback-list.html',
})
export class FeedbackList {
  api=inject(Api)
  allFeedbacks:any=signal([])

  ngOnInit(){
    this.getAllfeedbacks()
  }

  getAllfeedbacks(){
    this.api.getFeedbackAPI().subscribe((res:any)=>{
      this.allFeedbacks.set(res)
      console.log(res);
      
    })
  }

  updateFeedback(id:string,status:any){
    
    this.api.updateFeedbackStatusAPI(id,{status}).subscribe((res:any)=>{
      console.log(res);
      
      this.getAllfeedbacks()
    })
  }
}
