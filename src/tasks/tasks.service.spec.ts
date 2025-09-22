import { TasksService } from './tasks.service';
import { Repository } from 'typeorm';
import { Task } from '../entities/task.entity';

const mockTaskRepo = () => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  delete: jest.fn(),
});

const mockUser = { id: 10 } as any;

describe('TasksService', () => {
  let service: TasksService;
  let repo: ReturnType<typeof mockTaskRepo>;

  beforeEach(() => {
    repo = mockTaskRepo();
    service = new TasksService(repo as unknown as Repository<Task>);
  });

  it('create guarda tarea con userId', async () => {
    repo.create.mockImplementation(dto => dto);
    repo.save.mockImplementation(async t => ({ id:1, ...t }));
    const res = await service.create({ title:'Task', description:'Desc' }, mockUser);
    expect(res.id).toBe(1);
    expect(repo.create).toHaveBeenCalled();
  });

  it('findAll retorna listado del usuario', async () => {
    repo.find.mockResolvedValue([{ id:1 }]);
    const res = await service.findAll(mockUser);
    expect(res.length).toBe(1);
  });
});
