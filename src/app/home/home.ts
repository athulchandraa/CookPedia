import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { AdminRoutingModule } from '../admin/admin-routing-module';

@Component({
  imports: [Header, Footer, AdminRoutingModule],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {}
