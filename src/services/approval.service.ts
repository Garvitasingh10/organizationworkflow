import Approval from '../models/approval.model';

export const createApprovalRequest = async (
  employeeId: string,
  managerId: string,
  requestType: string,
  description?: string
) => {
  return Approval.create({
    employeeId,
    managerId,
    requestType,
    description,
    status: 'PENDING',
  });
};

export const getPendingApprovalsForManager = async (managerId: string) => {
  return Approval.find({
    managerId,
    status: 'PENDING',
  });
};

export const decideApproval = async (
  approvalId: string,
  managerId: string,
  status: 'APPROVED' | 'REJECTED'
) => {
  const approval = await Approval.findOne({ _id: approvalId });

  if (!approval) {
    throw new Error('Approval not found');
  }

  if (approval.managerId !== managerId) {
    throw new Error('Not authorized');
  }

  if (approval.status !== 'PENDING') {
    throw new Error('Already processed');
  }

  approval.status = status;
  await approval.save();

  return approval;
};
