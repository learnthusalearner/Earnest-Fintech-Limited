import { PrismaClient } from '@prisma/client';
import { withAccelerate } from '@prisma/extension-accelerate';

const prisma = new PrismaClient().$extends(withAccelerate());

export class TaskService {
  async createTask(userId: string, data: any) {
    const task = await prisma.task.create({
      data: {
        userId,
        title: data.title,
        description: data.description || '',
      },
    });

    return { task };
  }

  async getTasks(userId: string, query: any) {
    const page = query.page ? parseInt(query.page as string, 10) : 1;
    const limit = query.limit ? parseInt(query.limit as string, 10) : 10;
    const { status, search } = query;
    const skip = (page - 1) * limit;

    const whereClause: any = { userId };
    
    if (status) {
      whereClause.status = status;
    }

    if (search) {
      whereClause.title = { contains: search, mode: 'insensitive' };
    }

    const totalTasks = await prisma.task.count({ where: whereClause });
    const tasks = await prisma.task.findMany({
      where: whereClause,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    });

    return {
      tasks,
      page,
      totalPages: Math.ceil(totalTasks / limit),
      totalTasks,
    };
  }

  async getTask(userId: string, taskId: string) {
    const task = await prisma.task.findFirst({
      where: { id: taskId, userId },
    });

    if (!task) {
      throw { status: 404, message: 'Task not found' };
    }

    return task;
  }

  async updateTask(userId: string, taskId: string, data: any) {
    const existingTask = await this.getTask(userId, taskId);

    const updatedTask = await prisma.task.update({
      where: { id: existingTask.id },
      data,
    });

    return { task: updatedTask };
  }

  async deleteTask(userId: string, taskId: string) {
    const existingTask = await this.getTask(userId, taskId);

    await prisma.task.delete({
      where: { id: existingTask.id },
    });

    return { message: 'Task deleted successfully' };
  }

  async toggleTask(userId: string, taskId: string) {
    const existingTask = await this.getTask(userId, taskId);
    
    const newStatus = existingTask.status === 'pending' ? 'completed' : 'pending';

    const updatedTask = await prisma.task.update({
      where: { id: existingTask.id },
      data: { status: newStatus },
    });

    return { task: updatedTask };
  }
}
