import {
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class UpdateProductoDto {
  @IsString()
  @IsOptional()
  @MaxLength(30)
  codigo?: string;

  @IsString()
  @IsOptional()
  @MaxLength(60)
  codigo_barra?: string;

  @IsString()
  @IsOptional()
  @MaxLength(100)
  nombre?: string;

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
  @IsOptional()
  @Min(0)
  precio_venta?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  costo_compra?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  stock?: number;

  @IsNumber()
  @IsOptional()
  @Min(0)
  stock_minimo?: number;

  @IsInt()
  @IsOptional()
  iva_aplica?: number;

  @IsInt()
  @IsOptional()
  activo?: number;
}
