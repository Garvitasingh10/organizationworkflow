import { Request, Response } from 'express';
import {
  createApprovalRequest,
  getPendingApprovalsForManager
} from '../../services/approval.service';
import { decideApproval } from '../../services/approval.service';

export const createRequest = async (req: Request, res: Response) => {
  try {
    const employeeId = (req as any).user.id;
    const { managerId, requestType, description } = req.body;

    const approval = await createApprovalRequest(
      employeeId,
      managerId,
      requestType,
      description
    );

    return res.status(201).json(approval);
  } catch (err) {
    console.error('CREATE REQUEST ERROR:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

export const getPendingRequests = async (req: Request, res: Response) => {
  try {
    const managerId = (req as any).user.id;
    const approvals = await getPendingApprovalsForManager(managerId);
    return res.json(approvals);
  } catch (err) {
    console.error('GET PENDING ERROR:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};
export const decideRequest = async (req: Request, res: Response) => {
  try {
    const managerId = (req as any).user.id;
    const { id } = req.params;
    const { status } = req.body;

    if (!['APPROVED', 'REJECTED'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const approval = await decideApproval(id, managerId, status);

    return res.json(approval);
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
};

