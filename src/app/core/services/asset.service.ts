import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { PageResponse } from '../models/asset/page-response';
import { Asset } from '../models/asset/asset';

@Injectable({
  providedIn: 'root'
})
export class AssetService {

  private http = inject(HttpClient);

  private API = `${environment.apiUrl}/asset`;

  search(params: any): Observable<PageResponse<Asset>> {

    let httpParams = new HttpParams();

    // filtros
    if (params.serialNumber) {
      httpParams = httpParams.set('serialNumber', params.serialNumber);
    }

    if (params.model) {
      httpParams = httpParams.set('model', params.model);
    }

    if (params.status) {
      httpParams = httpParams.set('status', params.status);
    }

    if (params.categoryId) {
      httpParams = httpParams.set('categoryId', params.categoryId);
    }

    // paginación
    httpParams = httpParams.set('page', params.page ?? 0);
    httpParams = httpParams.set('size', params.size ?? 5);

    return this.http.get<PageResponse<Asset>>(
      `${this.API}/search`,
      { params: httpParams }
    );
  }

  create(asset: any) {
    return this.http.post(`${this.API}`, asset);
  }

  updateAsset(id: number, data: any) {
    return this.http.put(`${this.API}${id}`, data);
  }

  downloadReport() {
    return this.http.get<any>(`http://localhost:8080/api/reports`);
  }
}