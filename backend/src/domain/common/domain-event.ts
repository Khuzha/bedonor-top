/**
 * Represents a meaningful occurrence in the domain.
 *
 * Domain events are **immutable records** of something that happened — named
 * in past tense using ubiquitous language (e.g., `UserRegistered`,
 * `OrderPlaced`).
 *
 * Concrete event classes implement this interface and add whatever payload
 * fields consumers need to react to the event.
 *
 * Events are collected inside an {@link Aggregate} via `addDomainEvent()` and
 * dispatched by the infrastructure layer after the aggregate is persisted
 * (collect-then-dispatch pattern).
 *
 * @example
 * ```ts
 * class UserRegistered implements DomainEvent {
 *   public readonly occurredOn = new Date();
 *   public readonly eventName = 'UserRegistered';
 *
 *   constructor(public readonly userId: Identifier) {}
 * }
 * ```
 */
export interface DomainEvent {
  /** When this event occurred. Set at creation time, never changed. */
  readonly occurredOn: Date;

  /** A discriminator string identifying the event type (e.g. `'UserRegistered'`). */
  readonly eventName: string;
}
