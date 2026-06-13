import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Injectable()
export class ProductosService {
  constructor(private readonly databaseService: DatabaseService) {}
  async obtenerTodos() {
    const sql = `
    SELECT
      p.id,
      p.codigo,
      p.codigo_barra,
      p.nombre,
      p.descripcion,
      p.unidad_medida,
      p.ubicacion,
      p.precio_venta,
      p.costo_compra,
      p.stock,
      p.stock_minimo,
      p.iva_aplica,
      p.activo,
      p.created_at,
      p.updated_at,
      c.nombre AS categoria,
      m.nombre AS marca
    FROM productos p
    LEFT JOIN categorias_productos c ON p.categoria_id = c.id
    LEFT JOIN marcas m ON p.marca_id = m.id
    WHERE p.activo = 1
    ORDER BY p.nombre ASC;
    `;
    return this.databaseService.query(sql);
  }

  async obtenerPorId(id: number) {
    const sql = `
    SELECT
      p.id,
      p.codigo,
      p.codigo_barra,
      p.nombre,
      p.descripcion,
      p.categoria_id,
      p.marca_id,
      p.unidad_medida,
      p.ubicacion,
      p.precio_venta,
      p.costo_compra,
      p.stock,
      p.stock_minimo,
      p.iva_aplica,
      p.activo,
      p.created_at,
      p.updated_at,
      c.nombre AS categoria,
      m.nombre AS marca
    FROM productos p
    LEFT JOIN categorias_productos c ON p.categoria_id = c.id
    LEFT JOIN marcas m ON p.marca_id = m.id
    WHERE p.id = ? AND p.activo = 1
    LIMIT 1;
      `;

    const rows = await this.databaseService.query(sql, [id]);

    if (rows.length === 0) {
      return {
        message: 'Producto no encontrado',
        data: null,
      };
    }

    return rows[0];
  }

  async obtenerStockBajo() {
    const sql = `
      SELECT
        p.id,
        p.codigo,
        p.nombre,
        p.stock,
        p.stock_minimo,
        p.precio_venta,
        c.nombre AS categoria,
        m.nombre AS marca,
        CASE
          WHEN p.stock = 0 THEN 'SIN STOCK'
          WHEN p.stock <= p.stock_minimo THEN 'BAJO'
          ELSE 'NORMAL'
        END AS estado_stock
      FROM productos p
      LEFT JOIN categorias_productos c ON p.categoria_id = c.id
      LEFT JOIN marcas m ON p.marca_id = m.id
      WHERE p.activo = 1
        AND p.stock <= p.stock_minimo
      ORDER BY p.stock ASC;
    `;
    return this.databaseService.query(sql);
  }

  async crear(data: CreateProductoDto) {
    const sql = `
    INSERT INTO productos (
      codigo,
      codigo_barra,
      nombre,
      descripcion,
      categoria_id,
      marca_id,
      unidad_medida,
      ubicacion,
      precio_venta,
      costo_compra,
      stock,
      stock_minimo,
      iva_aplica
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
  `;

    const params = [
      data.codigo,
      data.codigo_barra ?? null,
      data.nombre,
      data.descripcion ?? null,
      data.categoria_id ?? null,
      data.marca_id ?? null,
      data.unidad_medida ?? 'UNIDAD',
      data.ubicacion ?? null,
      data.precio_venta,
      data.costo_compra,
      data.stock,
      data.stock_minimo,
      data.iva_aplica ?? 1,
    ];

    const result: any = await this.databaseService.query(sql, params);

    return {
      message: 'Producto creado correctamente',
      result,
    };
  }

  async actualizar(id: number, data: UpdateProductoDto) {
    const campos: string[] = [];
    const valores: any[] = [];

    if (data.codigo !== undefined) {
      campos.push('codigo = ?');
      valores.push(data.codigo);
    }

    if (data.codigo_barra !== undefined) {
      campos.push('codigo_barra = ?');
      valores.push(data.codigo_barra);
    }

    if (data.nombre !== undefined) {
      campos.push('nombre = ?');
      valores.push(data.nombre);
    }

    if (data.descripcion !== undefined) {
      campos.push('descripcion = ?');
      valores.push(data.descripcion);
    }

    if (data.categoria_id !== undefined) {
      campos.push('categoria_id = ?');
      valores.push(data.categoria_id);
    }

    if (data.marca_id !== undefined) {
      campos.push('marca_id = ?');
      valores.push(data.marca_id);
    }

    if (data.unidad_medida !== undefined) {
      campos.push('unidad_medida = ?');
      valores.push(data.unidad_medida);
    }

    if (data.ubicacion !== undefined) {
      campos.push('ubicacion = ?');
      valores.push(data.ubicacion);
    }

    if (data.precio_venta !== undefined) {
      campos.push('precio_venta = ?');
      valores.push(data.precio_venta);
    }

    if (data.costo_compra !== undefined) {
      campos.push('costo_compra = ?');
      valores.push(data.costo_compra);
    }

    if (data.stock !== undefined) {
      campos.push('stock = ?');
      valores.push(data.stock);
    }

    if (data.stock_minimo !== undefined) {
      campos.push('stock_minimo = ?');
      valores.push(data.stock_minimo);
    }

    if (data.iva_aplica !== undefined) {
      campos.push('iva_aplica = ?');
      valores.push(data.iva_aplica);
    }

    if (data.activo !== undefined) {
      campos.push('activo = ?');
      valores.push(data.activo);
    }

    if (campos.length === 0) {
      return {
        message: 'No se enviaron campos para actualizar',
      };
    }

    valores.push(id);

    const sql = `
    UPDATE productos
    SET ${campos.join(', ')}
    WHERE id = ?;
  `;

    const result: any = await this.databaseService.query(sql, valores);

    return {
      message: 'Producto actualizado correctamente',
      result,
    };
  }

  async eliminar(id: number) {
    const sql = `
    UPDATE productos
    SET activo = 0
    WHERE id = ?;
  `;

    const result: any = await this.databaseService.query(sql, [id]);

    return {
      message: 'Producto eliminado correctamente',
      result,
    };
  }
}
