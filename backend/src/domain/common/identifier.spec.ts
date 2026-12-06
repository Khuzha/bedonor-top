import { Identifier } from './identifier';

describe('Identifier', () => {
  describe('construction', () => {
    it('creates an Identifier from a valid non-empty string', () => {
      const id = Identifier.create('abc-123');
      expect(id.value).toBe('abc-123');
    });

    it('throws when given an empty string', () => {
      expect(() => Identifier.create('')).toThrow(
        'Identifier value must be a non-empty string',
      );
    });

    it('throws when given a whitespace-only string', () => {
      expect(() => Identifier.create('   ')).toThrow(
        'Identifier value must be a non-empty string',
      );
    });

    it('preserves the exact string value including special characters', () => {
      const raw = '018f4e7a-1b2c-7d3e-8f4a-5b6c7d8e9f0a';
      expect(Identifier.create(raw).value).toBe(raw);
    });
  });

  describe('immutability', () => {
    it('freezes the instance so fields cannot be mutated', () => {
      const id = Identifier.create('x');
      expect(() => {
        (id as unknown as Record<string, unknown>).value = 'y';
      }).toThrow();
    });

    it('returns a frozen object from unpack', () => {
      const id = Identifier.create('x');
      expect(Object.isFrozen(id.unpack())).toBe(true);
    });
  });

  describe('equals', () => {
    it('returns true for identifiers with the same value', () => {
      const a = Identifier.create('same-value');
      const b = Identifier.create('same-value');
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for identifiers with different values', () => {
      const a = Identifier.create('id-1');
      const b = Identifier.create('id-2');
      expect(a.equals(b)).toBe(false);
    });

    it('returns false when compared with null', () => {
      expect(Identifier.create('id').equals(null)).toBe(false);
    });

    it('returns false when compared with undefined', () => {
      expect(Identifier.create('id').equals(undefined)).toBe(false);
    });
  });

  describe('toString', () => {
    it('returns the raw string value', () => {
      const raw = '018f4e7a-1b2c-7d3e-8f4a-5b6c7d8e9f0a';
      expect(Identifier.create(raw).toString()).toBe(raw);
    });
  });

  describe('unpack', () => {
    it('returns the frozen props with the value field', () => {
      const id = Identifier.create('test-id');
      expect(id.unpack()).toEqual({ value: 'test-id' });
      expect(Object.isFrozen(id.unpack())).toBe(true);
    });
  });
});
