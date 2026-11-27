import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
@Component({
  imports: [RouterLink],
  selector: 'app-notfound',
  styleUrl: './notfound.scss',
  templateUrl: './notfound.html',
})
export class Notfound {
  constructor(
    title:Title
  ){
    title.setTitle("Not-found")
  }
}
