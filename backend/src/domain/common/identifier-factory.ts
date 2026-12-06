import type { Identifier } from './identifier';

/**
 * Abstract factory for generating entity identifiers.
 *
 * The domain layer defines this contract; the infrastructure layer provides
 * concrete implementations (e.g., UUIDv7). This keeps ID generation technology
 * out of the domain — the domain only knows that it can ask for a fresh
 * `Identifier` without caring how it was produced.
 *
 * @example
 * ```ts
 * // Domain usage (injected via DI):
 * class CreateUserUseCase {
 *   constructor(private readonly idFactory: IdentifierFactory) {}
 *
 *   execute(): User {
 *     const id = this.idFactory.generate();
 *     return User.create(id, { ... });
 *   }
 * }
 * ```
 */
export abstract class IdentifierFactory {
  /**
   * Generates a new unique `Identifier`.
   *
   * @returns A fresh `Identifier` whose value is guaranteed to be unique
   *   within the system (subject to the implementation's guarantees).
   */
  public abstract generate(): Identifier;
}
