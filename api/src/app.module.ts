import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'; /*leer las variables de entorno en cualquier parte del backend*/
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { ProductosModule } from './productos/productos.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true /*que no tendremos que importar ConfigModule en cada módulo.*/,
    }),
    DatabaseModule,
    ProductosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
