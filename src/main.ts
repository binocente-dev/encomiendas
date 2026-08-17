import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const logger = new Logger('Bootstrap');

  // ValidationPipe global: quita propiedades no declaradas, rechaza las desconocidas
  // y transforma los tipos (query params -> number, etc.).
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors();

  // Swagger disponible en /docs
  const swaggerConfig = new DocumentBuilder()
    .setTitle(
      configService.get<string>('SWAGGER_TITLE') ?? 'API Encomiendas - EMP-2026',
    )
    .setDescription(
      configService.get<string>('SWAGGER_DESCRIPTION') ??
        'API REST de encomiendas: NestJS + Drizzle ORM + PostgreSQL',
    )
    .setVersion(configService.get<string>('SWAGGER_VERSION') ?? '1.0.0')
    .build();
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, document);

  const port = configService.get<number>('PORT') ?? 3151;
  const appBuild = configService.get<string>('APP_BUILD') ?? 'SIN_BUILD';

  await app.listen(port);
  logger.log(`API Encomiendas corriendo en http://localhost:${port}`);
  logger.log(`Swagger (documentación) en http://localhost:${port}/docs`);
  logger.log(`APP_BUILD=${appBuild}`);
}

void bootstrap();
