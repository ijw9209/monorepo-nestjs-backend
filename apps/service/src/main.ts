//이러면 .env 파일을 읽을수 있음
import * as dotenv from 'dotenv';
dotenv.config();
import { NestFactory } from '@nestjs/core';
import { ServiceModule } from './service.module';

async function bootstrap() {
  const app = await NestFactory.create(ServiceModule);
  await app.listen(process.env.port ?? 4001);
}
bootstrap();
