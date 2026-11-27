import { HttpClient } from '@angular/common/http';
import {inject, Service } from '@angular/core';

@Service()
export class Testpost {
private http=inject(HttpClient)
private url="https://jsonplaceholder.typicode.com/posts"

getPosts(){
    return this.http.get(this.url)
}


}
