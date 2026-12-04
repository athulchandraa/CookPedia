import { ChartConfiguration } from './../../../../node_modules/chart.js/dist/types/index.d';
import { Component } from '@angular/core';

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
      data:[4,5,7,2,3]
    }]
  }
}
