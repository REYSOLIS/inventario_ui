import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Category } from '../models/category/category';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private http = inject(HttpClient);

  private API = 'http://localhost:8080/api/v1/category';

  /**
   * Obtener todas las categorías
   * Backend debe devolver: Category[]
   */
    getAll(): Observable<{ categories: Category[] }> {
    return this.http.get<{ categories: Category[] }>(this.API);
  }
  
}