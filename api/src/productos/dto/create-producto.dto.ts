import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

// El "!" significa que esta propiedad será recibida en tiempo de ejecución, no la inicialices aquí.

export class CreateProductoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  codigo!: string;

  @IsString()
  @IsOptional()
  @MaxLength(60)
  codigo_barra?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  nombre!: string;

  @IsString()
  @IsOptional()
  @MaxLength(250)
  descripcion?: string;

  @IsInt()
  @IsOptional()
  categoria_id?: number;

  @IsInt()
  @IsOptional()
  marca_id?: number;

  @IsString()
  @IsOptional()
  @MaxLength(20)
  unidad_medida?: string;

  @IsString()
  @IsOptional()
  @MaxLength(80)
  ubicacion?: string;

  @IsNumber()
  @Min(0)
  precio_venta!: number;

  @IsNumber()
  @Min(0)
  costo_compra!: number;

  @IsNumber()
  @Min(0)
  stock!: number;

  @IsNumber()
  @Min(0)
  stock_minimo!: number;

  @IsInt()
  @IsOptional()
  iva_aplica?: number;
}
