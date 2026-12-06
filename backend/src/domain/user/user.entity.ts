import { Aggregate } from '../common/aggregate';

import type { Identifier } from '../common/identifier';
import type { UserEmail } from './value-objects/user-email.vo';
import type { UserPassword } from './value-objects/user-password.vo';

interface UserFields {
  email: UserEmail;
  password: UserPassword;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User aggregate root.
 *
 * Owns {@link UserEmail} and {@link UserPassword} value objects.
 * External code references the User, never the VOs directly for persistence.
 */
export class User extends Aggregate<UserFields> {
  public declare email: UserEmail;
  public declare password: UserPassword;
  public declare createdAt: Date;
  public declare updatedAt: Date;

  public validate(): void {
    if (!this.email) {
      throw new Error('User email is required');
    }
    if (!this.password) {
      throw new Error('User password is required');
    }
  }

  public changeEmail(newEmail: UserEmail): void {
    this.email = newEmail;
    this.updatedAt = new Date();
  }

  public changePassword(newPassword: UserPassword): void {
    this.password = newPassword;
    this.updatedAt = new Date();
  }

  /**
   * Reconstitutes a User aggregate from persistence data.
   * Bypasses validation — data was already valid when stored.
   */
  public static reconstitute(
    id: Identifier,
    fields: UserFields,
  ): User {
    return new User(id, fields);
  }
}
