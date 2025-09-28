// src/app/shared/models/role.model.ts
export interface Role {
  id: number;
  name: string; // ADMIN, USER, MANAGER
  description?: string;
}
