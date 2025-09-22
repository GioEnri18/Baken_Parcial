"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const all_exceptions_filter_1 = require("./common/filters/all-exceptions.filter");
const swagger_1 = require("@nestjs/swagger");
const app_module_1 = require("./app.module");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const allowAll = process.env.CORS_ALLOW_ALL === 'true';
    if (allowAll) {
        app.enableCors({ origin: true, credentials: true });
        console.log('CORS: permitido cualquier origen');
    }
    else {
        const defaultOrigins = ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'];
        const extraOrigins = process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',').map(o => o.trim()).filter(Boolean) : [];
        const origins = Array.from(new Set([...defaultOrigins, ...extraOrigins]));
        app.enableCors({ origin: origins, credentials: true });
        console.log('CORS: orígenes permitidos =>', origins.join(', '));
    }
    app.useGlobalPipes(new common_1.ValidationPipe({
        whitelist: true,
        transform: true,
        forbidNonWhitelisted: true,
    }));
    app.useGlobalFilters(new all_exceptions_filter_1.AllExceptionsFilter());
    if (process.env.NODE_ENV !== 'production') {
        const config = new swagger_1.DocumentBuilder()
            .setTitle('Tasks API')
            .setDescription('API para autenticación y gestión de tareas')
            .setVersion('1.0')
            .addBearerAuth()
            .build();
        const document = swagger_1.SwaggerModule.createDocument(app, config);
        swagger_1.SwaggerModule.setup('docs', app, document);
        console.log('📘 Swagger UI: /docs');
    }
    const port = process.env.PORT || 3001;
    await app.listen(port);
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map