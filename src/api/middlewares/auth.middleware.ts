import { Request, Response, NextFunction } from 'express';

const auth = (req: Request, res: Response, next: NextFunction) => {
  (req as any).user = {
    id: 'manager123',
    role: 'MANAGER',
  };

  next();
};

export default auth;
