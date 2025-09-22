import { Repository } from 'typeorm';
import { Task } from '../entities/task.entity';
import { User } from '../entities/user.entity';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
export declare class TasksService {
    private taskRepository;
    constructor(taskRepository: Repository<Task>);
    create(createTaskDto: CreateTaskDto, user: User): Promise<Task>;
    findAll(user: User): Promise<Task[]>;
    findOne(id: number, user: User): Promise<Task>;
    update(id: number, updateTaskDto: UpdateTaskDto, user: User): Promise<Task>;
    remove(id: number, user: User): Promise<void>;
}
