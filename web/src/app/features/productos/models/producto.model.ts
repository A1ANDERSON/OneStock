export interface Producto {
  id: number;
  codigo: string;
  codigo_barra: string | null;
  nombre: string;
  descripcion: string | null;
  unidad_medida: string;
  ubicacion: string | null;
  precio_venta: string;
  costo_compra: string;
  stock: string;
  stock_minimo: string;
  iva_aplica: number;
  activo: number;
  created_at: string;
  updated_at: string;
  categoria: string | null;
  marca: string | null;
}
