import { Entity } from './entity';

import type { DomainEvent } from './domain-event';

/**
 * Abstract base class for DDD Aggregate Roots.
 *
 * An Aggregate Root is an {@link Entity} that serves as the **single entry
 * point** to a cluster of related entities and value objects (the
 * "aggregate"). It defines the consistency boundary — all invariants within
 * the aggregate are enforced by the root — and the transactional boundary —
 * one transaction modifies one aggregate.
 *
 * ### Domain Events
 *
 * Aggregate roots collect domain events during state changes via the
 * protected {@link addDomainEvent} method. The infrastructure layer pulls
 * these events after successful persistence using {@link pullDomainEvents}
 * (the **collect-then-dispatch** pattern).
 *
 * This keeps the domain layer free of event dispatching concerns and
 * guarantees that events are only dispatched when the aggregate has been
 * successfully persisted.
 *
 * ### What Aggregate provides on top of Entity
 * - Domain event collection via {@link addDomainEvent} (protected).
 * - Event retrieval and clearing via {@link pullDomainEvents} (public).
 * - A convenience check via {@link hasDomainEvents}.
 *
 * ### Vaughn Vernon's Four Rules
 * 1. **Model true invariants** in consistency boundaries.
 * 2. **Design small aggregates** — favour value objects over child entities.
 * 3. **Reference other aggregates by identity only** — never hold direct
 *    object references to other aggregate roots.
 * 4. **Use eventual consistency** outside the aggregate boundary — domain
 *    events enable cross-aggregate reactions without shared transactions.
 *
 * @typeParam T - The fields shape for this aggregate.
 *
 * @example
 * ```ts
 * interface UserFields {
 *   email: UserEmail;
 *   password: UserPassword;
 * }
 *
 * class User extends Aggregate<UserFields> {
 *   declare email: UserEmail;
 *   declare password: UserPassword;
 *
 *   public validate(): void {
 *     if (!this.email) throw new Error('Email required');
 *   }
 *
 *   changeEmail(newEmail: UserEmail): void {
 *     this.email = newEmail;
 *     this.addDomainEvent({
 *       occurredOn: new Date(),
 *       eventName: 'UserEmailChanged',
 *     });
 *   }
 * }
 * ```
 */
export abstract class Aggregate<T extends object> extends Entity<T> {
  private _domainEvents: DomainEvent[] = [];

  /**
   * Returns `true` when the aggregate has unpulled domain events.
   *
   * Useful for infrastructure code that wants to skip event dispatching
   * when there is nothing to dispatch.
   */
  public hasDomainEvents(): boolean {
    return this._domainEvents.length > 0;
  }

  /**
   * Returns all collected domain events and **clears the internal queue**.
   *
   * The infrastructure layer (repository or Unit of Work) calls this after
   * a successful persist to dispatch events. Returning a defensive copy
   * ensures the caller cannot accidentally mutate the aggregate's state.
   *
   * @returns A snapshot of the collected events. The internal queue is
   *   emptied — a subsequent call returns an empty array.
   */
  public pullDomainEvents(): readonly DomainEvent[] {
    const events = [...this._domainEvents];
    this._domainEvents = [];
    return events;
  }

  /**
   * Records a domain event to be dispatched after this aggregate is
   * persisted. Only the aggregate itself (or its subclass) should call
   * this — external code must not inject events.
   *
   * @param event - The domain event to record.
   */
  protected addDomainEvent(event: DomainEvent): void {
    this._domainEvents.push(event);
  }
}
