// src/app/shared/models/user.model.ts
export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[]; // e.g. ['ADMIN', 'MANAGER']
  active: boolean;
  createdBy?: number;
}
