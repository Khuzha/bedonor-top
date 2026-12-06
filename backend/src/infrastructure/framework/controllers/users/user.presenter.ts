import type { User } from '../../../../domain/user/user.entity';

export interface UserResponse {
  id: string;
  email: string;
  createdAt: string;
  updatedAt: string;
}

export class UserPresenter {
  public static toResponse(user: User): UserResponse {
    return {
      id: user.id.value,
      email: user.email.value,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
  }
}
