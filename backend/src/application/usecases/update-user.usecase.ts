import type { UserRepository } from '../../domain/user/user.repository';
import type { User } from '../../domain/user/user.entity';
import type { UserEmail } from '../../domain/user/value-objects/user-email.vo';
import type { UserPassword } from '../../domain/user/value-objects/user-password.vo';

export interface UpdateUserInput {
  id: string;
  email?: UserEmail;
  password?: UserPassword;
}

/**
 * Updates an existing User aggregate's email and/or password.
 *
 * Plain class — no NestJS decorators. Wired via custom providers in
 * the infrastructure layer's NestJS module.
 */
export class UpdateUserUseCase {
  public constructor(
    private readonly userRepository: UserRepository,
  ) {}

  public async execute(input: UpdateUserInput): Promise<User> {
    const user = await this.userRepository.findById(input.id);
    if (!user) {
      throw new Error(`User with id "${input.id}" not found`);
    }

    if (input.email) {
      const existing = await this.userRepository.findByEmail(input.email);
      if (existing && existing.id.value !== input.id) {
        throw new Error('User with this email already exists');
      }
      user.changeEmail(input.email);
    }

    if (input.password) {
      user.changePassword(input.password);
    }

    await this.userRepository.save(user);

    return user;
  }
}
