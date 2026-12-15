import { HttpClient } from '@angular/common/http';
import { Injectable, ɵɵresolveBody } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private apiURL = 'https://bookvault-api-mousumi-2026-e2dvgaafc2hmgqg0.swedencentral-01.azurewebsites.net/api/Books';
  
  constructor(private http: HttpClient) {}

  getBooks(): Observable<any> {
    return this.http.get(this.apiURL);
  }

 
  addBook(book : any): Observable<any>{

    return this.http.post(this.apiURL , book);
  }

  updateBook(book : any): Observable<any>{

    return this.http.put(this.apiURL , book);
  }
  deleteBook(book:any) : Observable<any>{

  return  this.http.delete(`${this.apiURL}/${ book.id }`);
  }

  getBookById(id: number): Observable <any>{

    return this.http.get(`${this.apiURL}/${id}`);

  }

  saveBook(book:any) : Observable<any>{

  return this.http.put(`${this.apiURL}/${book.id}`,book);
  }

   
}
