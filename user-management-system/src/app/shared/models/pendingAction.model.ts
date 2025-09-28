// Pending action (maker-checker)
export interface PendingAction {
  id: number;
  type: 'CREATE_USER' | 'UPDATE_USER' | 'CREATE_ROLE' | 'UPDATE_ROLE';
  payload: any; // full new resource or diff
  creatorId: number; // maker
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
  reviewedBy?: number;
  reviewedAt?: string;
  comment?: string;
}
