import { Component } from '@angular/core';
import { AdminRoutingModule } from '../admin/admin-routing-module';

@Component({
  imports: [AdminRoutingModule],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {}
