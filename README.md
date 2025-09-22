<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Descripción

Backend API para gestión de usuarios y tareas con autenticación JWT.

## Características Clave
- Autenticación JWT (register / login)
- CRUD de tareas aisladas por usuario
- Validación y sanitización (ValidationPipe con whitelist)
- CORS configurable: orígenes por defecto (`http://localhost:3000`, `http://localhost:5173`), lista adicional (`CORS_ORIGINS`) o modo libre (`CORS_ALLOW_ALL=true`)

## Variables de Entorno (`.env`)
```
PORT=3001
DATABASE_HOST=localhost
DATABASE_PORT=5433
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=tasks_db
JWT_SECRET=supersecret
JWT_EXPIRES_IN=1d
# (CORS) Lista adicional separada por comas
# CORS_ORIGINS=http://localhost:3002,https://otro-dominio.test
# (CORS) Permitir cualquier origen (solo desarrollo). Si es 'true' IGNORA CORS_ORIGINS
# CORS_ALLOW_ALL=false
```

## Instalación y Ejecución
```powershell
cd backend
docker compose up -d  # Inicia PostgreSQL
npm install
npm run start:dev
```
Servidor: http://localhost:3001

## Endpoints
Auth (sin token):
- POST /auth/register { email, password, name }
- POST /auth/login { email, password } → { access_token }

Tasks (requieren Authorization: Bearer <token>):
- POST /tasks { title, description? }
- GET /tasks
- GET /tasks/:id
- PATCH /tasks/:id { title?, description?, done? }
- DELETE /tasks/:id

## Seguridad
- ValidationPipe con whitelist y forbidNonWhitelisted
- JWT firmado con `JWT_SECRET`

## Pruebas E2E
```powershell
npm run test:e2e
```
Pruebas cubren: register → login → CRUD completo de tasks.

## Migraciones TypeORM
```powershell
npm run migration:run
npm run migration:revert
npm run migration:show
```

## Estructura Principal
```
src/
  auth/
  tasks/
  entities/
  main.ts
```

## Notas
- No se usa prefijo global; las rutas se exponen tal cual se listan arriba.
- Base de datos expuesta en host:5433 → contenedor:5432.
- `CORS_ORIGINS` permite añadir orígenes extra (coma separado).
- `CORS_ALLOW_ALL=true` (solo desarrollo) permite cualquier origen y tiene prioridad sobre `CORS_ORIGINS`.

## Próximas Mejoras Sugeridas
- Refresh tokens / revocación
- Soft deletes de tareas
- Paginación en listado de tasks
- Auditoría / logs estructurados

## Scripts Útiles
```
# Ejecutar unitarias + e2e en secuencia
npm run test:all

# Ejecutar flujo demostración (register/login/CRUD)
npm run demo-flow

# Cambiar base (ej: staging)
BASE_URL=https://staging.miapi.test npm run demo-flow
```

## Licencia
Uso interno / educativo.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ npm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
