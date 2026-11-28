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
loadingerror=signal<boolean>(false)
loading=signal<boolean>(true)
page=signal<any>(1)
totalpages=computed(()=> Math.ceil(this.total/this.limit));
pagination= computed(()=> Array.from({length:this.totalpages()},(_, i)=>i) )

ngOnInit(): void {

this.loadposts()
  

}

loadposts(){


    this.loading.set(true)
    this.loadingerror.set(false)
      this.blogs.getposts(this.limit, this.page()).subscribe({
        next: (data)=>{

    this.raw.set(data)
   this.total=Number(this.raw().headers.get('x-total-count'))
    this.posts.set(data.body ?? [])
this.loadingerror.set(false)

  
  },
  error:(error)=>{
    console.error("Could not load posts", error.name)
    this.loadingerror.set(true)
    this.posts.set([]);
    this.loading.set(false)
  },
  complete:()=>{
    this.loading.set(false)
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
