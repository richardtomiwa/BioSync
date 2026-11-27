import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { json } from 'stream/consumers';

@Service()
export class Postservice {

 
    private api='https://jsonplaceholder.typicode.com/posts'
        private api2='https://jsonplaceholder.typicode.com/photos'

    private http= inject(HttpClient);
    private readonly key="user"


    saveToStorage(data:any){
        localStorage.setItem(this.key, JSON.stringify(data));

    }
    
    getposts(limit:any, page:any){

        return this.http.get<any[]>(this.api+`?_limit=${limit}&_page=${page}`, {
            observe:'response'
        })

    }


    getpostbyid(id:any){
        return this.http.get<any>(`${this.api}/${id}`)
    }

}
