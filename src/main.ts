import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync } from 'fs';
import { GlobalExceptionFilter } from './common/exception/global-exception-filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalFilters(new GlobalExceptionFilter());

  const config = new DocumentBuilder()
    .setTitle('Type Safe NestJS Example')
    .setDescription('API documentation for Type Safe NestJS Example')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  if (process.env.NODE_ENV !== 'production') {
    writeFileSync('./swagger-spec.json', JSON.stringify(documentFactory(), null, 2));
  }

  await app.listen(3000);
}
bootstrap();
