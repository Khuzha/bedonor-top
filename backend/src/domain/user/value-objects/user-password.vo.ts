import { ValueObject } from '../../common/value-object';

interface UserPasswordFields {
  readonly value: string;
}

/**
 * Value Object representing a user password.
 *
 * Stores the password value (hashed or plain depending on lifecycle stage).
 * Validates minimum strength requirements on construction.
 */
export class UserPassword extends ValueObject<UserPasswordFields> {
  public static readonly MIN_LENGTH = 8;

  public declare readonly value: string;

  public static create(password: string): UserPassword {
    return new UserPassword({ value: password });
  }

  public validate(): void {
    if (
      !this.value ||
      this.value.length < UserPassword.MIN_LENGTH
    ) {
      throw new Error(
        `Password must be at least ${UserPassword.MIN_LENGTH} characters`,
      );
    }
  }
}
