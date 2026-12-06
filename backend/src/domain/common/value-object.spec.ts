import { ValueObject } from './value-object';

// --- Test doubles ---

interface NameFields {
  readonly value: string;
}

class Name extends ValueObject<NameFields> {
  public static create(name: string): Name {
    return new Name({ value: name });
  }

  public declare readonly value: string;

  public validate(): void {
    if (!this.value || this.value.trim().length === 0) {
      throw new Error('Name cannot be empty');
    }
  }
}

interface MoneyFields {
  readonly amount: number;
  readonly currency: string;
}

class Money extends ValueObject<MoneyFields> {
  public static create(amount: number, currency: string): Money {
    return new Money({ amount, currency });
  }

  public declare readonly amount: number;
  public declare readonly currency: string;

  public validate(): void {
    if (this.amount < 0) {
      throw new Error('Amount cannot be negative');
    }
    if (!this.currency || this.currency.trim().length === 0) {
      throw new Error('Currency is required');
    }
  }
}

// A different VO with the same shape as Name, to test cross-type inequality
class Label extends ValueObject<NameFields> {
  public static create(label: string): Label {
    return new Label({ value: label });
  }

  public declare readonly value: string;

  public validate(): void {
    if (!this.value) {
      throw new Error('Label cannot be empty');
    }
  }
}

// VO containing another VO as a field
interface PricedItemFields {
  readonly name: Name;
  readonly price: Money;
}

class PricedItem extends ValueObject<PricedItemFields> {
  public static create(name: Name, price: Money): PricedItem {
    return new PricedItem({ name, price });
  }

  public declare readonly name: Name;
  public declare readonly price: Money;

  public validate(): void {
    // name and price are typed as non-nullable — no runtime guard needed
  }
}

// VO with array fields
interface TagSetFields {
  readonly tags: readonly string[];
}

class TagSet extends ValueObject<TagSetFields> {
  public static create(tags: string[]): TagSet {
    return new TagSet({ tags });
  }

  public declare readonly tags: readonly string[];

  public validate(): void {
    if (this.tags.length === 0) {
      throw new Error('At least one tag is required');
    }
  }
}

// --- Tests ---

describe('ValueObject', () => {
  describe('immutability', () => {
    it('freezes the instance so fields cannot be mutated', () => {
      const name = Name.create('Alice');
      expect(() => {
        (name as unknown as Record<string, unknown>).value = 'Bob';
      }).toThrow();
    });

    it('does not share reference with the original props object', () => {
      const original = { value: 'Alice' };
      const name = new (Name as unknown as new (p: NameFields) => Name)(
        original,
      );
      original.value = 'Bob';
      expect(name.value).toBe('Alice');
    });

    it('deep-freezes nested plain objects like arrays', () => {
      const tagSet = TagSet.create(['a', 'b']);
      expect(Object.isFrozen(tagSet.tags)).toBe(true);
    });
  });

  describe('self-validation', () => {
    it('rejects invalid state on construction', () => {
      expect(() => Name.create('')).toThrow('Name cannot be empty');
      expect(() => Name.create('   ')).toThrow('Name cannot be empty');
    });

    it('rejects invalid multi-field state', () => {
      expect(() => Money.create(-1, 'USD')).toThrow(
        'Amount cannot be negative',
      );
      expect(() => Money.create(10, '')).toThrow('Currency is required');
    });

    it('allows valid state', () => {
      const name = Name.create('Alice');
      expect(name.value).toBe('Alice');

      const money = Money.create(100, 'USD');
      expect(money.amount).toBe(100);
      expect(money.currency).toBe('USD');
    });
  });

  describe('equals', () => {
    it('returns true for VOs with identical values', () => {
      const a = Name.create('Alice');
      const b = Name.create('Alice');
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for VOs with different values', () => {
      const a = Name.create('Alice');
      const b = Name.create('Bob');
      expect(a.equals(b)).toBe(false);
    });

    it('returns false when compared with null', () => {
      const a = Name.create('Alice');
      expect(a.equals(null)).toBe(false);
    });

    it('returns false when compared with undefined', () => {
      const a = Name.create('Alice');
      expect(a.equals(undefined)).toBe(false);
    });

    it('returns false for different VO types with the same value', () => {
      const name = Name.create('tag');
      const label = Label.create('tag');
      expect(name.equals(label)).toBe(false);
    });

    it('compares multi-field VOs by all properties', () => {
      const a = Money.create(100, 'USD');
      const b = Money.create(100, 'USD');
      const c = Money.create(100, 'EUR');
      const d = Money.create(50, 'USD');

      expect(a.equals(b)).toBe(true);
      expect(a.equals(c)).toBe(false);
      expect(a.equals(d)).toBe(false);
    });

    it('handles Date fields correctly', () => {
      interface TimestampFields {
        readonly value: Date;
      }

      class Timestamp extends ValueObject<TimestampFields> {
        public static create(date: Date): Timestamp {
          return new Timestamp({ value: date });
        }

        public declare readonly value: Date;

        public validate(): void {}
      }

      const a = Timestamp.create(new Date('2024-01-01'));
      const b = Timestamp.create(new Date('2024-01-01'));
      const c = Timestamp.create(new Date('2025-06-15'));

      expect(a.equals(b)).toBe(true);
      expect(a.equals(c)).toBe(false);
    });

    it('compares nested ValueObject fields via their equals method', () => {
      const item1 = PricedItem.create(
        Name.create('Widget'),
        Money.create(10, 'USD'),
      );
      const item2 = PricedItem.create(
        Name.create('Widget'),
        Money.create(10, 'USD'),
      );
      const item3 = PricedItem.create(
        Name.create('Widget'),
        Money.create(20, 'USD'),
      );

      expect(item1.equals(item2)).toBe(true);
      expect(item1.equals(item3)).toBe(false);
    });

    it('compares array fields by value, not reference', () => {
      const a = TagSet.create(['x', 'y']);
      const b = TagSet.create(['x', 'y']);
      const c = TagSet.create(['x', 'z']);
      const d = TagSet.create(['x']);

      expect(a.equals(b)).toBe(true);
      expect(a.equals(c)).toBe(false);
      expect(a.equals(d)).toBe(false);
    });
  });

  describe('unpack', () => {
    it('returns a frozen plain object with the fields', () => {
      const name = Name.create('Alice');
      const unpacked = name.unpack();
      expect(unpacked).toEqual({ value: 'Alice' });
      expect(Object.isFrozen(unpacked)).toBe(true);
    });

    it('returns all fields for multi-field VOs', () => {
      const money = Money.create(42, 'EUR');
      expect(money.unpack()).toEqual({ amount: 42, currency: 'EUR' });
    });
  });

  describe('toString', () => {
    it('returns the raw value for single-value VOs', () => {
      const name = Name.create('Alice');
      expect(name.toString()).toBe('Alice');
    });

    it('returns a descriptive string for multi-field VOs', () => {
      const money = Money.create(100, 'USD');
      const str = money.toString();
      expect(str).toContain('Money');
      expect(str).toContain('100');
      expect(str).toContain('USD');
    });

    it('serializes nested VOs correctly', () => {
      const item = PricedItem.create(
        Name.create('Widget'),
        Money.create(10, 'USD'),
      );
      const str = item.toString();
      expect(str).toContain('PricedItem');
      expect(str).toContain('Widget');
      expect(str).toContain('USD');
    });
  });

  describe('validate', () => {
    it('is callable publicly', () => {
      const name = Name.create('Alice');
      expect(() => name.validate()).not.toThrow();
    });
  });
});
