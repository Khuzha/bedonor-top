import { User } from '../../domain/user/user.entity';

import type { IdentifierFactory } from '../../domain/common/identifier-factory';
import type { UserRepository } from '../../domain/user/user.repository';
import type { UserEmail } from '../../domain/user/value-objects/user-email.vo';
import type { UserPassword } from '../../domain/user/value-objects/user-password.vo';

export interface CreateUserInput {
  email: UserEmail;
  password: UserPassword;
}

/**
 * Creates a new User aggregate.
 *
 * Plain class — no NestJS decorators. Wired via custom providers in
 * the infrastructure layer's NestJS module.
 */
export class CreateUserUseCase {
  public constructor(
    private readonly userRepository: UserRepository,
    private readonly identifierFactory: IdentifierFactory,
  ) {}

  public async execute(input: CreateUserInput): Promise<User> {
    const existingUser = await this.userRepository.findByEmail(input.email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const id = this.identifierFactory.generate();
    const now = new Date();

    const user = User.reconstitute(id, {
      email: input.email,
      password: input.password,
      createdAt: now,
      updatedAt: now,
    });
    user.validate();

    await this.userRepository.save(user);

    return user;
  }
}
