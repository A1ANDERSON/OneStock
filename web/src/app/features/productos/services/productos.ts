import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto.model';

/*el puente entre Angular y NestJS.*/

@Injectable({
  providedIn: 'root',
})
export class Productos {
  private apiUrl = 'http://localhost:3000/productos'; /*Gaurda la ruta de la API*/

  constructor(private http: HttpClient) {}

  obtenerProductos(): Observable<Producto[]> {
    return this.http.get<Producto[]>(this.apiUrl);
  }

  eliminarProducto(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
