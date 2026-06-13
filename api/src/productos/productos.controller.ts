import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ProductosService } from './productos.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

@Controller('productos')
export class ProductosController {
  constructor(private readonly productosService: ProductosService) {}

  @Get()
  async obtenerTodos() {
    return await this.productosService.obtenerTodos();
  }

  @Get('stock-bajo')
  async obtenerStockBajo() {
    return await this.productosService.obtenerStockBajo();
  }

  @Get(':id')
  async obtenerPorId(@Param('id', ParseIntPipe) id: number) {
    return await this.productosService.obtenerPorId(id);
  }

  @Post()
  async crear(@Body() data: CreateProductoDto) {
    return await this.productosService.crear(data);
  }

  @Patch(':id')
  async actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateProductoDto,
  ) {
    return await this.productosService.actualizar(id, data);
  }

  @Delete(':id')
  async eliminar(@Param('id', ParseIntPipe) id: number) {
    return await this.productosService.eliminar(id);
  }
}
