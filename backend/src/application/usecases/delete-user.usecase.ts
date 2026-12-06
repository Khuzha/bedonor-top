import type { UserRepository } from '../../domain/user/user.repository';

/**
 * Deletes an existing User aggregate by ID.
 *
 * Plain class — no NestJS decorators. Wired via custom providers in
 * the infrastructure layer's NestJS module.
 */
export class DeleteUserUseCase {
  public constructor(
    private readonly userRepository: UserRepository,
  ) {}

  public async execute(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new Error(`User with id "${id}" not found`);
    }

    await this.userRepository.delete(id);
  }
}
