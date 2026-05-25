import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { MicroserviceOptions } from '@nestjs/microservices/interfaces/microservice-configuration.interface';
import { Transport } from '@nestjs/microservices/enums/transport.enum';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, 
    {
      options: {
        port: 3001,
        host: '127.0.0.1'
      },
      transport: Transport.TCP
    }
  );
  await app.listen();
}
bootstrap();
