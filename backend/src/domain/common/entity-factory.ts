import type { Entity } from './entity';
import type { Identifier } from './identifier';
import type { IdentifierFactory } from './identifier-factory';

/**
 * Abstract factory for creating new domain entities.
 *
 * Uses the **template method pattern**: the public {@link create} method
 * orchestrates ID generation, entity construction, and validation.
 * Subclasses provide the concrete construction logic via {@link build}.
 *
 * Each aggregate root gets its own concrete factory. All factories share
 * this base class, ensuring consistent creation semantics:
 * 1. Generate a unique ID via {@link IdentifierFactory}.
 * 2. Build the entity via the subclass-provided {@link build} method.
 * 3. Validate the entity via its {@link Entity.validate} method.
 *
 * This is an **abstract class** rather than an interface because:
 * - It provides shared implementation (the template method).
 * - It works as a NestJS DI injection token without `@Inject()` workarounds.
 * - It is consistent with {@link IdentifierFactory} in this codebase.
 *
 * @typeParam TEntity - The concrete entity type this factory produces.
 * @typeParam TInput - The raw input required to create the entity.
 *
 * @example
 * ```ts
 * class UserFactory extends EntityFactory<User, CreateUserInput> {
 *   protected build(id: Identifier, input: CreateUserInput): User {
 *     return new User(id, {
 *       email: UserEmail.create(input.email),
 *       name: input.name,
 *     });
 *   }
 * }
 *
 * const factory = new UserFactory(identifierFactory);
 * const user = factory.create({ email: 'a@b.com', name: 'Alice' });
 * ```
 */
export abstract class EntityFactory<
  TEntity extends Entity<object>,
  TInput,
> {
  public constructor(protected readonly identifierFactory: IdentifierFactory) {}

  /**
   * Constructs the concrete entity from an ID and raw input.
   *
   * Subclasses implement this to instantiate the specific entity type,
   * converting raw input into domain types (e.g., creating Value Objects
   * from primitives).
   *
   * @param id - The generated unique identifier.
   * @param input - The raw creation input.
   * @returns The constructed entity (not yet validated).
   */
  protected abstract build(id: Identifier, input: TInput): TEntity;

  /**
   * Creates a new entity from the given input.
   *
   * Generates a fresh ID, delegates to {@link build} for construction,
   * then calls {@link Entity.validate} to enforce business invariants.
   *
   * @param input - The raw creation input.
   * @returns A fully constructed, validated entity.
   * @throws When {@link Entity.validate} rejects the entity's state.
   */
  public create(input: TInput): TEntity {
    const id = this.identifierFactory.generate();
    const entity = this.build(id, input);
    entity.validate();
    return entity;
  }
}
