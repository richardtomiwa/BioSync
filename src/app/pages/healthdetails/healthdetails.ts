import {Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-healthdetails',
  styleUrl: './healthdetails.scss',
  templateUrl: './healthdetails.html',
})
export class Healthdetails implements OnInit {


private fb=new FormBuilder()
private destroyref=inject(DestroyRef)
healthdetails=this.fb.group({
  bp:["", [Validators.required, Validators.minLength(2)]],
  symptoms:["", [Validators.required, Validators.minLength(20)]]
})

ngOnInit(): void {

this.healthdetails.valueChanges.pipe(takeUntilDestroyed(this.destroyref)).subscribe((v)=>{
  console.log(v)
})


}
}
