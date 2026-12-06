import type { User } from './user.entity';
import type { UserEmail } from './value-objects/user-email.vo';

/**
 * Repository interface for the User aggregate root.
 *
 * Defines persistence contracts using domain language.
 * Implementation lives in the infrastructure layer.
 */
export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: UserEmail): Promise<User | null>;
  save(user: User): Promise<void>;
  delete(id: string): Promise<void>;
}
