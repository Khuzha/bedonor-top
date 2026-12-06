import { ValueObject } from '../../common/value-object';

interface UserEmailFields {
  readonly value: string;
}

/**
 * Value Object representing a validated user email address.
 *
 * Validates format on construction and is immutable thereafter.
 */
export class UserEmail extends ValueObject<UserEmailFields> {
  public declare readonly value: string;

  public static create(email: string): UserEmail {
    return new UserEmail({ value: email });
  }

  public validate(): void {
    if (!this.value?.includes('@')) {
      throw new Error(`Invalid email address: "${this.value}"`);
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.value)) {
      throw new Error(`Invalid email format: "${this.value}"`);
    }
  }
}
