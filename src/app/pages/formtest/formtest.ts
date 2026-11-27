import { Component, inject, OnInit} from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Testpost } from '../../services/testpost';


@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-formtest',
  styleUrl: './formtest.scss',
  templateUrl: './formtest.html',
})
export class Formtest implements OnInit{

private post=inject(Testpost)
private fb= new FormBuilder()
register=this.fb.group({
  name:["", [Validators.required]],
  password:["", [Validators.required]]
})

ngOnInit(): void {
  this.register.valueChanges.subscribe((data)=>{
    console.log(data)
  })

  this.post.getPosts().subscribe((res)=>{
    console.log(res);
    
  })
}

}
