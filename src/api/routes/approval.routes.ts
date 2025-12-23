import { Router } from 'express';
import auth from '../middlewares/auth.middleware';
import {
  createRequest,
  getPendingRequests,
  decideRequest
} from '../controllers/approval.controller';

const router = Router();

// employee creates request
router.post('/', auth, createRequest);

// manager gets pending requests
router.get('/pending', auth, getPendingRequests);

// manager approves / rejects request
router.post('/:id/decision', auth, decideRequest);

export default router;
