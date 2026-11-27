import { Component, inject } from '@angular/core';
import { AdminRoutingModule } from '../admin/admin-routing-module';
import { Router } from '@angular/router';

@Component({
  imports: [AdminRoutingModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  isUserLogin:boolean=false
  loginUsername:string=""
  router=inject(Router)

  ngOnInit(){
    if(sessionStorage.getItem("token") && sessionStorage.getItem('user')){
      this.isUserLogin=true
      const user=JSON.parse(sessionStorage.getItem('user') || "")
      this.loginUsername=user.username
    }
  }

  logout(){
    sessionStorage.clear()
    this.loginUsername=""
    this.isUserLogin=false
    this.router.navigateByUrl("/")
  }
}
