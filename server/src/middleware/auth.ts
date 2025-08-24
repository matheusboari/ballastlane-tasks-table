import { Request, Response, NextFunction } from 'express';

export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
  };
}

export const authMiddleware = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const userId = req.headers['x-user-id'];

  if (!userId || typeof userId !== 'string') {
    res.status(401).json({ 
      error: 'x-user-id header is required',
      details: 'Provide a valid user ID in the x-user-id header'
    });
    return;
  }

  // In a real system, you would validate if the user exists
  // For simplicity, we accept any valid string
  if (userId.trim().length === 0) {
    res.status(401).json({ 
      error: 'Invalid user ID',
      details: 'User ID cannot be empty'
    });
    return;
  }

  req.user = { id: userId };
  next();
};
