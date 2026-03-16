import { Request, Response, NextFunction } from 'express';
import { TaskService } from '../services/task.service';

const taskService = new TaskService();

export class TaskController {
  async createTask(req: Request, res: Response, next: NextFunction) {
    try {
      if (!(req as any).user?.id) throw { status: 401, message: 'Unauthorized' };
      const result = await taskService.createTask((req as any).user.id, req.body);
      res.status(201).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getTasks(req: Request, res: Response, next: NextFunction) {
    try {
      if (!(req as any).user?.id) throw { status: 401, message: 'Unauthorized' };
      const result = await taskService.getTasks((req as any).user.id, req.query);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async getTask(req: Request, res: Response, next: NextFunction) {
    try {
      if (!(req as any).user?.id) throw { status: 401, message: 'Unauthorized' };
      const result = await taskService.getTask((req as any).user.id, req.params.id as string);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async updateTask(req: Request, res: Response, next: NextFunction) {
    try {
      if (!(req as any).user?.id) throw { status: 401, message: 'Unauthorized' };
      const result = await taskService.updateTask((req as any).user.id, req.params.id as string, req.body);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async deleteTask(req: Request, res: Response, next: NextFunction) {
    try {
      if (!(req as any).user?.id) throw { status: 401, message: 'Unauthorized' };
      const result = await taskService.deleteTask((req as any).user.id, req.params.id as string);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }

  async toggleTask(req: Request, res: Response, next: NextFunction) {
    try {
      if (!(req as any).user?.id) throw { status: 401, message: 'Unauthorized' };
      const result = await taskService.toggleTask((req as any).user.id, req.params.id as string);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  }
}
