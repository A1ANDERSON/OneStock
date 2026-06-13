import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: 'http://localhost:4200',
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //elimina campos que no estén definidos en el DTO.
      forbidNonWhitelisted: true, //lanza error si mandas campos que no deberían existir.
      transform: true, //ayuda a convertir datos al tipo esperado.
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
