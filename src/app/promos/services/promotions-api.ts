import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { CategoriesResponse } from '../interfaces/categories-response';
import { Observable } from 'rxjs';
import { BrandsResponse } from '../interfaces/brands-response';

const BASE_URL = environment.BASE_URL;
const KEY = environment.KEY;

@Injectable({
  providedIn: 'root',
})
export class PromotionsApi {

  private http = inject(HttpClient);


  public getCategories(): Observable<CategoriesResponse> {

    return this.http.get<CategoriesResponse>(`${BASE_URL}/`, {
      params: {
        key : KEY,
        m: 'lista_categorias'
      }
    });

  }

  public getBrands(id_category : string, typeOrden: string, limit:number = 16, offset:number = 1): Observable<BrandsResponse> {

     return this.http.get<BrandsResponse>(`${BASE_URL}/`, {
      params: {
        key : KEY,
        m: 'lista_marcas',
        limit: limit,
        offset: offset,
        id_categoria: id_category,
        orden: typeOrden

      }
    });
  }

}
