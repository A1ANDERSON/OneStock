import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Producto } from '../models/producto.model';
import { Productos } from '../services/productos';

@Component({
  selector: 'app-productos-page',
  imports: [],
  templateUrl: './productos-page.html',
  styleUrl: './productos-page.css',
})
export class ProductosPage implements OnInit {
  productos: Producto[] = [];
  cargando = false;
  error = '';

  constructor(
    private readonly productosService: Productos,
    private readonly changeDetectorRef: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.cargarProductos();
  }

  cargarProductos(): void {
    this.cargando = true;
    this.error = '';

    this.productosService.obtenerProductos().subscribe({
      next: (productos) => {
        //console.log('Productos recibidos:', productos);

        this.productos = productos;
        this.cargando = false;

        this.changeDetectorRef.markForCheck();
      },
      error: (error) => {
        console.error('Error al cargar productos:', error); //Solo para depurar

        this.error = `No se pudieron cargar los productos. Estado: ${error.status}`;
        this.cargando = false;

        this.changeDetectorRef.markForCheck();
      },
    });
  }
}
