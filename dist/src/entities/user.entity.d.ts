import { Task } from './task.entity';
export declare class User {
    id: number;
    email: string;
    password: string;
    name: string;
    tasks: Task[];
    createdAt: Date;
    updatedAt: Date;
}
