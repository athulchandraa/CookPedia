import { Router } from '@angular/router';
import { ChartConfiguration } from './../../../../node_modules/chart.js/dist/types/index.d';
import { Component, inject } from '@angular/core';
import { Api } from '../../services/api';

@Component({
  selector: 'app-dashboard',
  standalone: false,
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  selected = new Date()


  barChartOptions:ChartConfiguration<'bar'>['options']={
    responsive:true,
    plugins:{
      legend:{
        display:false
      },
      title:{
        text:"Analyzis of Dwonload Recipe Based on Cuisine",
        display:true
      }
    }
  }


  barChartData:ChartConfiguration<'bar'>['data']={
    labels:["Italian","Asian","Chinese","Indian","Pakistani"],
    datasets:[{
      label:"Count",
      data:[4,5,7,10,3]
    }]
  }

  sidebarOpen:boolean=true
  router=inject(Router)
  api=inject(Api)

  userCount=this.api.getUserListAPI()
  recipeCount=this.api.getAllRecipesAPi()
  downloadCount=this.api.getDownloadListAPI()
  feedbackCount=this.api.getFeedbackAPI()

  isToggle(){
    this.sidebarOpen=!this.sidebarOpen
  }

  logout(){
    sessionStorage.clear()
    this.router.navigateByUrl('/')
  }

  constructor(){
    this.downloadCount.subscribe((res:any)=>{
      // console.log(res);
      let output:any={}

      res.forEach((item:any)=>{
        let cuisine=item.cuisine
        let currCount=item.count

        if(cuisine in output){
          output[cuisine] += currCount
        }else{
          output[cuisine]=currCount
        }
        // console.log(output);
      })

      const allCuisine=Object.keys(output)
      const allDwonloads:Array<number>=Object.values(output)




        this.barChartData={
          labels:allCuisine,
          datasets:[{
            label:"Count",
            data:allDwonloads
          }]
        }


      
      
      
    })
  }


}
