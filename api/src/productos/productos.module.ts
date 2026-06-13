import { Module } from '@nestjs/common';
import { ProductosController } from './productos.controller';
import { ProductosService } from './productos.service';
import { DatabaseModule } from '../database/database.module';

@Module({
  imports: [DatabaseModule], //Usamos databaseModule para poder ejecutar SQL sin esto ProductoService no podria usar DatabaseService
  controllers: [ProductosController],
  providers: [ProductosService],
})
export class ProductosModule {}
