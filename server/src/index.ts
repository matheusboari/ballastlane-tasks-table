import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import taskRoutes from './routes/task-routes';

const app: Application = express();
const PORT = process.env['PORT'] || 3001;

// Security middleware
app.use(helmet());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit of 100 requests per IP per window
  message: 'Too many requests from this IP, try again later.'
});
app.use(limiter);

// CORS for development
app.use(cors({
  origin: process.env['NODE_ENV'] === 'production' 
    ? ['http://localhost:5174'] 
    : true,
  credentials: true
}));

// JSON parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/tasks', taskRoutes);

// Health check route
app.get('/health', (req: express.Request, res: express.Response) => {
  return res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Tasks API'
  });
});

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response) => {
  return res.status(500).json({ error: 'Internal server error' });
});

// Middleware for routes not found
app.use('*', (req: express.Request, res: express.Response) => {
  return res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Tasks Server running on port ${PORT}`);
  console.log(`📱 API available at http://localhost:${PORT}/api`);
  console.log(`🏥 Health check at http://localhost:${PORT}/health`);
});

export default app;
