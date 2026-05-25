import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder } from 'node_modules/@nestjs/swagger/dist/document-builder';
import { SwaggerModule } from 'node_modules/@nestjs/swagger/dist/swagger-module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();


  const config = new DocumentBuilder()
    .setTitle('API exemplo Microservices')
    .setDescription('Exemplo pratico de microservice')
    .setVersion('1.0')
    .build();

  const documentoFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, documentoFactory());

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
