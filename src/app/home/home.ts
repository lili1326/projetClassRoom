import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  title!:string;
  description!:string;
  createdAt!:Date;
  numero!:number;
  imageUrl!:string;

  ngOnInit(): void {
    this.title = "création d'un trajet";
    this.description ="Créér son trajet ses étapes avec une map";
    this.createdAt = new Date();
    this.numero = 1
    this.imageUrl = 'https://cdn.pixabay.com/photo/2017/09/04/16/58/passport-2714675_1280.jpg ';
  }
} 
