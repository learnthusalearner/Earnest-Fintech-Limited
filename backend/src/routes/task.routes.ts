import { Router } from 'express';
import { TaskController } from '../controllers/task.controller';
import { authMiddleware } from '../middleware/auth.middleware';
import { createTaskSchema, updateTaskSchema, taskQuerySchema } from '../validators/task.validator';
import { Request, Response, NextFunction } from 'express';

const router = Router();
const taskController = new TaskController();

const validate = (schema: any) => 
  (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse({
        body: req.body,
        query: req.query,
        params: req.params,
      });
      next();
    } catch (error) {
      next(error);
    }
  };

// Apply auth middleware to all task routes
router.use(authMiddleware);

router.post('/', validate(createTaskSchema as any), taskController.createTask);
router.get('/', validate(taskQuerySchema as any), taskController.getTasks);
router.get('/:id', taskController.getTask);
router.patch('/:id', validate(updateTaskSchema as any), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.patch('/:id/toggle', taskController.toggleTask);

export default router;
