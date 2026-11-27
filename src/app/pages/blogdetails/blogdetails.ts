import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { Postservice } from '../../services/post';

@Component({
  imports: [],
  selector: 'app-blogdetails',
  styleUrl: './blogdetails.scss',
  templateUrl: './blogdetails.html',
})
export class Blogdetails implements OnInit {
http=inject(Postservice);
id=input.required<string>()
blog=signal<any>({})
ngOnInit(): void {
this.loadblog()
  
}

loadblog(){
  this.http.getpostbyid(this.id()).subscribe((data)=>{
    this.blog.set(data)
    console.log(this.blog())
  })
  




}

}
