import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // (Revertido) Sin helmet ni prefijo global /api

  // CORS configurable
  const allowAll = process.env.CORS_ALLOW_ALL === 'true';
  if (allowAll) {
    app.enableCors({ origin: true, credentials: true });
    console.log('CORS: permitido cualquier origen');
  } else {
  const defaultOrigins = ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'];
    const extraOrigins = process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',').map(o => o.trim()).filter(Boolean) : [];
    const origins = Array.from(new Set([...defaultOrigins, ...extraOrigins]));
    app.enableCors({ origin: origins, credentials: true });
    console.log('CORS: orígenes permitidos =>', origins.join(', '));
  }

  // Configurar pipes globales
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
    forbidNonWhitelisted: true,
  }));

  // Filtro global
  app.useGlobalFilters(new AllExceptionsFilter());

  // Swagger solo en no-producción
  if (process.env.NODE_ENV !== 'production') {
    const config = new DocumentBuilder()
      .setTitle('Tasks API')
      .setDescription('API para autenticación y gestión de tareas')
      .setVersion('1.0')
      .addBearerAuth()
      .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('docs', app, document);
    console.log('📘 Swagger UI: /docs');
  }

  const port = process.env.PORT || 3001;
  await app.listen(port);
  console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
}
bootstrap();
