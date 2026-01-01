import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import readOnlyMiddleware from './middleware/readOnly';
import dashboardRoutes from './routes/dashboard';
import usersRoutes from './routes/users';
import leadsRoutes from './routes/leads';
import jobPostsRoutes from './routes/jobPosts';
import jobApplicationsRoutes from './routes/jobApplications';
import chatsRoutes from './routes/chats';
import adminRoutes from './routes/adminRoutes';

const createApp = (): Express => {
  const app = express();

  app.use(cors({ origin: true }));
  app.use(express.json());
  app.use(readOnlyMiddleware);
  app.use(morgan('tiny'));

  app.use('/api/dashboard', dashboardRoutes);
  app.use('/api/users', usersRoutes);
  app.use('/api/leads', leadsRoutes);
  app.use('/api/job-posts', jobPostsRoutes);
  app.use('/api/job-applications', jobApplicationsRoutes);
  app.use('/api/chats', chatsRoutes);
  app.use('/api/admin', adminRoutes);

  app.use((req: Request, res: Response) => {
    res.status(404).json({ message: 'Route not found' });
  });

  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  });

  return app;
};

export default createApp;
