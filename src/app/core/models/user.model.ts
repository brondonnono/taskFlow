import { UserEnumRole } from '../enum/enum';

export type UserRole = UserEnumRole.ADMIN | UserEnumRole.MEMBER;

export interface User {
  id: string;
  email: string;
  role: UserRole;
  createdAt: string;
}
