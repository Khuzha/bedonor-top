/**
 * Abstract base class for DDD Value Objects.
 *
 * A Value Object has no conceptual identity — two instances with the
 * same fields are considered equal. It is immutable from the moment of
 * construction and self-validates its invariants via {@link validate}.
 *
 * Domain properties live directly on the instance (not inside a nested
 * `props` bag). Subclasses use `declare readonly` to tell TypeScript
 * about the fields assigned at runtime by the base constructor.
 *
 * @typeParam T - The fields shape for this Value Object.
 *
 * @example
 * ```ts
 * interface UserEmailFields {
 *   readonly value: string;
 * }
 *
 * class UserEmail extends ValueObject<UserEmailFields> {
 *   declare readonly value: string;
 *
 *   public validate(): void {
 *     if (!this.value.includes('@')) throw new Error('Invalid email');
 *   }
 *
 *   static create(email: string): UserEmail {
 *     return new UserEmail({ value: email });
 *   }
 * }
 * ```
 */
export abstract class ValueObject<T extends object> {
  /**
   * Constructs the Value Object.
   *
   * 1. Copies every field from `props` directly onto the instance.
   * 2. Calls {@link validate} — fields are accessible via `this`.
   * 3. Deep-freezes the instance for immutability.
   *
   * @param props - The initial fields. Must satisfy the invariants enforced by {@link validate}.
   * @throws When {@link validate} rejects the provided fields.
   */
  protected constructor(props: T) {
    Object.assign(this, props);
    this.validate();
    deepFreezeInstance(this);
  }

  /**
   * Validates the instance after field assignment. Subclasses must throw a
   * descriptive error when any business invariant is violated.
   *
   * Fields are already assigned on `this` when this method runs, so
   * implementations can read `this.amount`, `this.currency`, etc. directly.
   *
   * @throws When any invariant is violated.
   */
  public abstract validate(): void;

  /**
   * Compares this Value Object to another by structural equality.
   *
   * Two Value Objects are equal when:
   * 1. They are the same concrete type (same constructor).
   * 2. Every field is equal — using {@link valuesEqual}, which recursively
   *    handles nested Value Objects, Dates, and arrays.
   *
   * @param vo - The other Value Object to compare against. Accepts `null` and
   *   `undefined` for ergonomic use without null-checks at call sites.
   * @returns `true` when both instances represent the same value; `false` otherwise.
   */
  public equals(vo?: ValueObject<object> | null): boolean {
    if (vo === null || vo === undefined) {
      return false;
    }
    if (this.constructor !== vo.constructor) {
      return false;
    }
    const self = this as unknown as Record<string, unknown>;
    const other = vo as unknown as Record<string, unknown>;
    const keysA = Object.keys(self);
    const keysB = Object.keys(other);
    if (keysA.length !== keysB.length) {
      return false;
    }
    return keysA.every((key) => valuesEqual(self[key], other[key]));
  }

  /**
   * Returns a human-readable string representation of this Value Object.
   *
   * - Single-field VOs whose only key is `"value"` return the raw value string
   *   (e.g. `UserEmail` with `value: "a@b.com"` → `"a@b.com"`).
   * - Multi-field VOs return `ClassName({...fields})`, with nested Value Objects
   *   serialised via their own {@link unpack} result so the output is not
   *   double-wrapped.
   *
   * @returns A string suitable for logging and debugging.
   */
  public toString(): string {
    const self = this as unknown as Record<string, unknown>;
    const keys = Object.keys(self);
    if (keys.length === 1 && keys[0] === 'value') {
      return String(self.value);
    }
    return `${this.constructor.name}(${JSON.stringify(this.unpack(), replacer)})`;
  }

  /**
   * Returns a frozen plain object containing this Value Object's fields.
   *
   * Useful in mappers and infrastructure adapters that need to read the raw
   * fields without going through individual accessors. The returned object is
   * frozen — any attempt to mutate it will throw in strict mode.
   *
   * @returns A frozen plain object typed as `Readonly<T>`.
   */
  public unpack(): Readonly<T> {
    return Object.freeze({ ...this }) as unknown as Readonly<T>;
  }
}

/**
 * Recursively compares two arbitrary values for semantic equality.
 *
 * - `ValueObject` instances are compared via their `equals` method.
 * - `Date` instances are compared by timestamp (`getTime`).
 * - Arrays are compared element-by-element with the same rules applied recursively.
 * - All other values are compared with strict equality (`===`).
 *
 * @param a - Left-hand value.
 * @param b - Right-hand value.
 * @returns `true` when the two values are semantically equal.
 */
function valuesEqual(a: unknown, b: unknown): boolean {
  if (a instanceof ValueObject && b instanceof ValueObject) {
    return a.equals(b);
  }
  if (a instanceof Date && b instanceof Date) {
    return a.getTime() === b.getTime();
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) {
      return false;
    }
    return a.every((item, i) => valuesEqual(item, b[i]));
  }
  return a === b;
}

/**
 * Recursively freezes an object instance and all nested objects.
 *
 * `Object.freeze` is inherently shallow. This helper recurses into every
 * own value that is a non-null, non-frozen object — including nested plain
 * objects, arrays, and their children. Already-frozen values (e.g. nested
 * `ValueObject` instances) are skipped to avoid redundant work.
 *
 * @param obj - The object to deep-freeze.
 */
function deepFreezeInstance(obj: object): void {
  Object.freeze(obj);
  for (const value of Object.values(obj)) {
    if (
      value !== null &&
      typeof value === 'object' &&
      !Object.isFrozen(value)
    ) {
      deepFreezeInstance(value);
    }
  }
}

/**
 * `JSON.stringify` replacer that unwraps nested `ValueObject` instances.
 *
 * Without this, `JSON.stringify` on a plain object containing `ValueObject`
 * values would serialise each VO's own properties directly — which is correct
 * after the props-removal refactoring. However, the replacer is kept for
 * consistency and to produce clean `unpack()`-based output in `toString()`.
 *
 * @param _key - The current JSON key (unused).
 * @param value - The current value being serialised.
 * @returns The plain fields record when `value` is a `ValueObject`; otherwise the value unchanged.
 */
function replacer(_key: string, value: unknown): unknown {
  if (value instanceof ValueObject) {
    return value.unpack();
  }
  return value;
}
