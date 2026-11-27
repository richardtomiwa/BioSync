import { Component, computed, inject, OnInit, signal} from '@angular/core';
import { Postservice } from '../../../services/post';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-blogslist',
  styleUrl: './blogslist.scss',
  templateUrl: './blogslist.html',
})
export class Blogslist implements OnInit{
blogs=inject(Postservice);
posts=signal<any[]>([])
raw=signal<any>([])
total:any
limit=10
loading=signal<boolean>(true)
page=signal<any>(1)
totalpages=computed(()=> Math.ceil(this.total/this.limit));
pagination= computed(()=> Array.from({length:this.totalpages()},(_, i)=>i) )

ngOnInit(): void {

this.loadposts()
  

}

loadposts(){
  this.blogs.getposts(this.limit, this.page()).subscribe((data)=>{
    if(data){
      console.log("hiiiiiii")
    try {

    this.raw.set(data)
   this.total=Number(this.raw().headers.get('x-total-count'))
    this.posts.set(data.body ?? [])
    this.loading.set(false) 

    if(this.posts().length>0){
console.log(this.posts())
    }else{
      console.log("Error: failed to load")
    }
    } catch (error) {
      // console.log("Error"+error)
      console.error("error", error)
      this.loading.set(false)
    }
  }else{
    console.log("Error: couldn't load posts")
  }
  })
}

gotopage(movepage:any){
this.loading.set(true)
this.page.set(movepage + 1)
this.loadposts()
scrollTo(0,-0)

}

nextpage(){
  
}

}
