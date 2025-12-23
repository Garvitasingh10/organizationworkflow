import { Schema, model, Types } from 'mongoose';

const ApprovalSchema = new Schema(
  {
    employeeId: {
  type: String,
  required: true
},

    managerId: {
  type: String,
  required: true
},


    requestType: {
      type: String,
      enum: [
        'LEAVE',
        'WORK_FROM_HOME',
        'EXPENSE_REIMBURSEMENT',
        'ASSET_REQUEST',
        'SHIFT_CHANGE'
      ],
      required: true
    },

    description: {
      type: String
    },

    status: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED'],
      default: 'PENDING'
    }
  },
  { timestamps: true }
);

export default model('Approval', ApprovalSchema);
