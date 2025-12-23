import { Router } from 'express';
import approvalRoutes from './routes/approval.routes';
import authRoutes from './routes/auth';
import userRoutes from './routes/user';

export default () => {
  const app = Router();

  app.use('/approvals', approvalRoutes);
  app.use('/auth', authRoutes);
  app.use('/users', userRoutes);

  return app;
};
