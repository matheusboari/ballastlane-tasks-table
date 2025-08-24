import { Router, Response } from 'express';
import { TaskService } from '../services/task-service';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth';
import { validateRequest, validateQuery } from '../middleware/validation';
import { createTaskSchema, updateTaskSchema, paginationSchema } from '../schemas/task-schemas';

const router: Router = Router();
const taskService = new TaskService();

// POST /api/tasks - Create task
router.post('/', 
  authMiddleware,
  validateRequest(createTaskSchema),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const createdTask = await taskService.createTask(req.body, req.user!.id);
      return res.status(201).json(createdTask);
    } catch (error) {
      console.error('Error creating task:', error);
      return res.status(500).json({
        error: 'Error creating task',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
);

// GET /api/tasks - List user tasks
router.get('/', 
  authMiddleware,
  validateQuery(paginationSchema),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { page, limit } = req.query;
      const pagination = { page: Number(page), limit: Number(limit) };
      const result = await taskService.getTasks(req.user!.id, pagination);
      return res.json(result);
    } catch (error) {
      console.error('Error listing tasks:', error);
      return res.status(500).json({
        error: 'Error listing tasks',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
);

// GET /api/tasks/:id - Get specific task
router.get('/:id', 
  authMiddleware,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const taskId = req.params['id'];
      if (!taskId) {
        return res.status(400).json({ error: 'Task ID is required' });
      }
      
      const task = await taskService.getTaskById(taskId, req.user!.id);
      
      if (!task) {
        return res.status(404).json({ error: 'Task not found' });
      }
      
      return res.json(task);
    } catch (error) {
      console.error('Error getting task:', error);
      return res.status(500).json({
        error: 'Error getting task',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
);

// PUT /api/tasks/:id - Update task
router.put('/:id', 
  authMiddleware,
  validateRequest(updateTaskSchema),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const taskId = req.params['id'];
      if (!taskId) {
        return res.status(400).json({ error: 'Task ID is required' });
      }
      
      const updatedTask = await taskService.updateTask(taskId, req.body, req.user!.id);
      return res.json(updatedTask);
    } catch (error) {
      console.error('Error updating task:', error);
      return res.status(500).json({
        error: 'Error updating task',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
);

// DELETE /api/tasks/:id - Delete task
router.delete('/:id', 
  authMiddleware,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const taskId = req.params['id'];
      if (!taskId) {
        return res.status(400).json({ error: 'Task ID is required' });
      }
      
      await taskService.deleteTask(taskId, req.user!.id);
      return res.status(204).send();
    } catch (error) {
      console.error('Error deleting task:', error);
      return res.status(500).json({
        error: 'Error deleting task',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
);

// PATCH /api/tasks/:id/status - Update only status
router.patch('/:id/status', 
  authMiddleware,
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const taskId = req.params['id'];
      if (!taskId) {
        return res.status(400).json({ error: 'Task ID is required' });
      }
      
      const { status } = req.body;
      
      if (!status || !['TODO', 'IN_PROGRESS', 'DONE'].includes(status)) {
        return res.status(400).json({
          error: 'Invalid status',
          details: 'Status must be TODO, IN_PROGRESS or DONE'
        });
      }
      
      const updatedTask = await taskService.updateTaskStatus(taskId, status, req.user!.id);
      return res.json(updatedTask);
    } catch (error) {
      console.error('Error updating task status:', error);
      return res.status(500).json({
        error: 'Error updating task status',
        details: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  }
);

export default router;
