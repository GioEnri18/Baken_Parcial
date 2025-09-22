import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';

// Nota: Usa la DB configurada; idealmente en real se aislaría una DB temporal.

describe('Auth + Tasks Flow (e2e)', () => {
  let app: INestApplication;
  let token: string;
  let createdTaskId: string;
  const unique = Date.now();
  const email = `e2e_${unique}@example.com`;
  const password = 'secret123';

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('REGISTER -> 201', async () => {
  const res = await request(app.getHttpServer())
	.post('/auth/register')
      .send({ email, password, name: 'E2E User' })
      .expect(201);
    expect(res.body.access_token).toBeDefined();
  });

  it('LOGIN -> 200', async () => {
  const res = await request(app.getHttpServer())
	.post('/auth/login')
      .send({ email, password })
      .expect(200);
    expect(res.body.access_token).toBeDefined();
    token = res.body.access_token;
  });

  it('CREATE TASK -> 201', async () => {
  const res = await request(app.getHttpServer())
	.post('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Task E2E', description: 'Creada en test' })
      .expect(201);
    expect(res.body.id).toBeDefined();
    expect(res.body.title).toBe('Task E2E');
    createdTaskId = res.body.id;
  });

  it('LIST TASKS -> 200 includes created', async () => {
  const res = await request(app.getHttpServer())
	.get('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .expect(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.find((t: any) => t.id === createdTaskId)).toBeTruthy();
  });

  it('TOGGLE TASK -> 200 done true', async () => {
  const res = await request(app.getHttpServer())
	.patch(`/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ done: true })
      .expect(200);
    expect(res.body.done).toBe(true);
  });

  it('DELETE TASK -> 204', async () => {
  await request(app.getHttpServer())
	.delete(`/tasks/${createdTaskId}`)
      .set('Authorization', `Bearer ${token}`)
      .expect(204);
  });
});
