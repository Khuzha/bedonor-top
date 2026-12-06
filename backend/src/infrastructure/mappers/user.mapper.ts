import { Identifier } from '../../domain/common/identifier';
import { User } from '../../domain/user/user.entity';
import { UserEmail } from '../../domain/user/value-objects/user-email.vo';
import { UserPassword } from '../../domain/user/value-objects/user-password.vo';

import type { UserPersistenceModel } from '../database/models/user.model';

export class UserMapper {
  public static toDomain(raw: UserPersistenceModel): User {
    return User.reconstitute(Identifier.create(raw.id), {
      email: UserEmail.create(raw.email),
      password: UserPassword.create(raw.password),
      createdAt: raw.createdAt,
      updatedAt: raw.updatedAt,
    });
  }

  public static toPersistence(
    user: User,
  ): UserPersistenceModel {
    return {
      id: user.id.value,
      email: user.email.value,
      password: user.password.value,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
