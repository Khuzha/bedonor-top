import type { User } from '../../domain/user/user.entity';
import type { UserRepository } from '../../domain/user/user.repository';

export class GetUserUseCase {
  public constructor(private readonly userRepository: UserRepository) {}

  public async execute(id: string): Promise<User | null> {
    return this.userRepository.findById(id);
  }
}
