import { DataSource } from 'typeorm';
import { ConfigModule } from '@nestjs/config';
import { User } from './src/entities/user.entity';
import { Task } from './src/entities/task.entity';

ConfigModule.forRoot();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST || 'localhost',
  port: parseInt(process.env.DATABASE_PORT || '5432'),
  username: process.env.DATABASE_USERNAME || 'postgres',
  password: process.env.DATABASE_PASSWORD || 'password',
  database: process.env.DATABASE_NAME || 'tasks_app',
  entities: [User, Task],
  migrations: ['src/migrations/*.ts'],
  synchronize: false,
});