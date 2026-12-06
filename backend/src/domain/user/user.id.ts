import { Identifier } from '../common/identifier';

/**
 * Strongly-typed identifier for the User aggregate root.
 *
 * Wraps a raw string ID with the same semantics as {@link Identifier}.
 * Having a dedicated type prevents accidentally passing a `ProductId`
 * where a `UserId` is expected — the compiler catches the mistake.
 */
export class UserId extends Identifier {}
