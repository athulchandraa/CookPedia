import { Component, inject } from '@angular/core';
import { Api } from '../services/api';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { FormsModule } from '@angular/forms';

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
}
