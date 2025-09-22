import { AuthService } from './auth.service';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import * as bcrypt from 'bcryptjs';

jest.mock('bcryptjs', () => ({
  hash: jest.fn().mockResolvedValue('hashed'),
  compare: jest.fn().mockResolvedValue(true),
}));

const mockUserRepo = () => ({
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
});

const mockJwtService = () => ({
  sign: jest.fn().mockReturnValue('signed-token'),
});

describe('AuthService', () => {
  let service: AuthService;
  let userRepo: ReturnType<typeof mockUserRepo>;
  let jwt: ReturnType<typeof mockJwtService>;

  beforeEach(() => {
    userRepo = mockUserRepo();
    jwt = mockJwtService();
    service = new AuthService(userRepo as unknown as Repository<User>, jwt as unknown as JwtService);
  });

  describe('register', () => {
    it('crea usuario y retorna token', async () => {
      userRepo.findOne.mockResolvedValue(null);
      userRepo.create.mockImplementation(dto => dto);
      userRepo.save.mockImplementation(async u => ({ id: 1, ...u }));
      const result = await service.register({ email: 'a@b.c', password: 'secret123', name: 'Test' });
      expect(userRepo.findOne).toHaveBeenCalled();
      expect(result.access_token).toBe('signed-token');
    });
  });

  describe('login', () => {
    it('retorna token si credenciales válidas', async () => {
      userRepo.findOne.mockResolvedValue({ id: 1, email: 'a@b.c', password: 'hashed' });
      const result = await service.login({ email: 'a@b.c', password: 'secret123' });
      expect(result.access_token).toBe('signed-token');
      expect(bcrypt.compare).toHaveBeenCalled();
    });
  });
});
