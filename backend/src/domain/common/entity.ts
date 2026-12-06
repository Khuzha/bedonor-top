import type { Identifier } from './identifier';

/**
 * Abstract base class for DDD Entities.
 *
 * An Entity is defined by a **thread of continuity and identity**, not by its
 * attributes. Two entities with the same ID are the same entity regardless of
 * any other attribute value. Unlike Value Objects, entities are **mutable** —
 * their state changes over time through domain-meaningful operations.
 *
 * Domain properties live directly on the instance (not inside a nested
 * `props` bag). Subclasses use `declare` to tell TypeScript about the fields
 * assigned at runtime by the base constructor.
 *
 * ### What Entity provides
 * - A unique {@link Identifier} (`_id`) that persists for the entity's lifetime.
 * - Identity-based equality via {@link equals} — only the ID is compared.
 * - A public abstract {@link validate} method for invariant enforcement.
 * - A `toString` for logging and debugging.
 * - A static {@link isEntity} type-guard for safe runtime checks.
 *
 * ### What Entity does NOT provide
 * - Attribute equality (that is the role of {@link ValueObject}).
 * - Domain events (that is the role of {@link Aggregate}).
 * - Persistence concerns — entities are pure domain objects.
 *
 * ### Validation
 * The constructor does **not** call {@link validate}. New entities are
 * created through an {@link EntityFactory} which calls `validate()` after
 * construction. Entities reconstituted from persistence (via mappers)
 * bypass validation — the data was already valid when stored.
 *
 * @typeParam T - The fields shape for this entity.
 *
 * @example
 * ```ts
 * interface UserFields {
 *   email: UserEmail;
 *   name: string;
 * }
 *
 * class User extends Entity<UserFields> {
 *   declare email: UserEmail;
 *   declare name: string;
 *
 *   public validate(): void {
 *     if (!this.name) throw new Error('Name required');
 *   }
 *
 *   changeName(name: string): void {
 *     this.name = name;
 *   }
 * }
 * ```
 */
export abstract class Entity<T extends object> {
  /**
   * Type guard that checks whether an arbitrary value is an `Entity`.
   *
   * @param obj - The value to check.
   * @returns `true` when `obj` is an `Entity` instance.
   */
  public static isEntity(obj: unknown): obj is Entity<object> {
    return obj instanceof Entity;
  }

  /** The unique identity of this entity. Never changes after construction. */
  protected readonly _id: Identifier;

  /**
   * Constructs an Entity.
   *
   * Copies every field from `props` directly onto the instance. The entity
   * is NOT frozen — state changes over time through domain methods.
   *
   * Prefer {@link EntityFactory} for creating new entities (it generates an
   * ID and calls {@link validate}). Use the constructor directly only for
   * reconstitution from persistence (via mappers).
   *
   * @param id - The unique identifier for this entity.
   * @param props - The initial fields of the entity.
   */
  public constructor(id: Identifier, props: T) {
    this._id = id;
    Object.assign(this, props);
  }

  /**
   * The unique identifier of this entity.
   */
  public get id(): Identifier {
    return this._id;
  }

  /**
   * Validates the entity's current state. Subclasses must throw a descriptive
   * error when any business invariant is violated.
   *
   * This method is called by {@link EntityFactory} after construction for new
   * entities. It can also be called explicitly to re-validate after state
   * changes or data migration.
   *
   * @throws When any invariant is violated.
   */
  public abstract validate(): void;

  /**
   * Compares this entity to another by **identity only**.
   *
   * Two entities are equal when they share the same ID, regardless of any
   * other attribute differences. This is the fundamental DDD distinction
   * between Entity and Value Object equality.
   *
   * @param entity - The other entity to compare against. Accepts `null` and
   *   `undefined` for ergonomic use without null-checks at call sites.
   * @returns `true` when both entities have the same ID; `false` otherwise.
   */
  public equals(entity?: Entity<object> | null): boolean {
    if (entity === null || entity === undefined) {
      return false;
    }
    if (this === entity) {
      return true;
    }
    if (!Entity.isEntity(entity)) {
      return false;
    }
    return this._id.equals(entity._id);
  }

  /**
   * Returns a human-readable string representation of this entity for
   * logging and debugging purposes.
   *
   * @returns `ClassName(id)` — e.g. `User(018f4e7a-...)`.
   */
  public toString(): string {
    return `${this.constructor.name}(${this._id.toString()})`;
  }
}
