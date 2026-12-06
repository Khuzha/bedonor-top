import { v7 } from 'uuid';

import { Identifier } from '../../domain/common/identifier';
import { IdentifierFactory } from '../../domain/common/identifier-factory';

/**
 * Infrastructure implementation of {@link IdentifierFactory} that generates
 * UUIDv7 identifiers.
 *
 * UUIDv7 is time-sortable (1 ms precision), which makes it safe to use as a
 * primary key in databases without causing B-tree index fragmentation. It
 * retains the collision resistance of UUIDv4 while enabling creation-order
 * sorting by ID alone.
 *
 * This is the only place in the codebase that imports the `uuid` library.
 * The domain layer never sees it.
 */
export class UuidIdentifierFactory extends IdentifierFactory {
  /**
   * Generates a new unique `Identifier` backed by a UUIDv7 string.
   *
   * @returns A fresh `Identifier` wrapping a newly generated UUIDv7 value.
   */
  public generate(): Identifier {
    return Identifier.create(v7());
  }
}
