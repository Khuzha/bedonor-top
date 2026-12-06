import { ValueObject } from './value-object';

/**
 * The fields shape for the Identifier Value Object.
 */
interface IdentifierFields {
  readonly value: string;
}

/**
 * A Value Object that wraps a raw string identity.
 *
 * `Identifier` is the domain-layer type for entity IDs. It carries no notion
 * of how the value was generated — that responsibility belongs to
 * {@link IdentifierFactory} implementations in the infrastructure layer.
 *
 * Two `Identifier` instances are equal when they wrap the same string value.
 * Like all Value Objects, an `Identifier` is immutable once created.
 *
 * @example
 * ```ts
 * const id = Identifier.create('018f4e7a-1b2c-7d3e-8f4a-5b6c7d8e9f0a');
 * id.value; // '018f4e7a-1b2c-7d3e-8f4a-5b6c7d8e9f0a'
 * id.toString(); // '018f4e7a-1b2c-7d3e-8f4a-5b6c7d8e9f0a'
 *
 * const other = Identifier.create('018f4e7a-1b2c-7d3e-8f4a-5b6c7d8e9f0a');
 * id.equals(other); // true
 * ```
 */
export class Identifier extends ValueObject<IdentifierFields> {
  /**
   * Creates an `Identifier` from a raw string value.
   *
   * @param value - The raw ID string. Must be a non-empty, non-whitespace string.
   * @throws When the value is empty or whitespace-only.
   */
  public static create(value: string): Identifier {
    return new Identifier({ value });
  }

  public declare readonly value: string;

  public validate(): void {
    if (!this.value || this.value.trim().length === 0) {
      throw new Error('Identifier value must be a non-empty string');
    }
  }
}
