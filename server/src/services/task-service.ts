import { PrismaClient, Task } from '@prisma/client';
import { CreateTaskRequest, PaginationQuery, TaskListResponse, TaskStatus, UpdateTaskRequest } from '../types/task';

export class TaskService {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async createTask(data: CreateTaskRequest, userId: string): Promise<Task> {
    // Create user if it doesn't exist
    const user = await this.prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        email: `${userId}@example.com` // Generate a default email
      }
    });

    return this.prisma.task.create({
      data: {
        ...data,
        dueDate: new Date(data.dueDate),
        userId: user.id
      }
    });
  }

  async getTasks(userId: string, pagination: PaginationQuery): Promise<TaskListResponse> {
    const { page, limit } = pagination;
    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
      this.prisma.task.findMany({
        where: { userId },
        orderBy: { dueDate: 'asc' },
        skip,
        take: limit
      }),
      this.prisma.task.count({
        where: { userId }
      })
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      tasks: tasks as any,
      total,
      page,
      limit,
      totalPages
    };
  }

  async getTaskById(id: string, userId: string): Promise<Task | null> {
    return this.prisma.task.findFirst({
      where: {
        id,
        userId
      }
    });
  }

  async updateTask(id: string, data: UpdateTaskRequest, userId: string): Promise<Task> {
    // Check if the task belongs to the user
    const existingTask = await this.getTaskById(id, userId);
    if (!existingTask) {
      throw new Error('Task not found or access denied');
    }

    const updateData: any = { ...data };
    if (data.dueDate) {
      updateData.dueDate = new Date(data.dueDate);
    }

    return this.prisma.task.update({
      where: { id },
      data: updateData
    });
  }

  async deleteTask(id: string, userId: string): Promise<void> {
    // Check if the task belongs to the user
    const existingTask = await this.getTaskById(id, userId);
    if (!existingTask) {
      throw new Error('Task not found or access denied');
    }

    await this.prisma.task.delete({
      where: { id }
    });
  }

  async updateTaskStatus(id: string, status: TaskStatus, userId: string): Promise<Task> {
    return this.updateTask(id, { status }, userId);
  }

  async getTasksByStatus(userId: string, status: TaskStatus): Promise<Task[]> {
    return this.prisma.task.findMany({
      where: {
        userId,
        status
      },
      orderBy: { dueDate: 'asc' }
    });
  }

  async getOverdueTasks(userId: string): Promise<Task[]> {
    const now = new Date();
    return this.prisma.task.findMany({
      where: {
        userId,
        dueDate: {
          lt: now
        },
        status: {
          not: TaskStatus.DONE
        }
      },
      orderBy: { dueDate: 'asc' }
    });
  }
}
