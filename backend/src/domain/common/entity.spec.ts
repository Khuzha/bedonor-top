import { Entity } from './entity';
import { Identifier } from './identifier';

// --- Test doubles ---

interface ProductFields {
  name: string;
  price: number;
}

class Product extends Entity<ProductFields> {
  public static create(id: Identifier, fields: ProductFields): Product {
    return new Product(id, fields);
  }

  public declare name: string;
  public declare price: number;

  public validate(): void {
    if (!this.name || this.name.trim().length === 0) {
      throw new Error('Product name is required');
    }
    if (this.price < 0) {
      throw new Error('Product price cannot be negative');
    }
  }
}

interface OrderFields {
  total: number;
}

class Order extends Entity<OrderFields> {
  public static create(id: Identifier, fields: OrderFields): Order {
    return new Order(id, fields);
  }

  public declare total: number;

  public validate(): void {}
}

// --- Helpers ---

function makeId(value = 'default-id'): Identifier {
  return Identifier.create(value);
}

// --- Tests ---

describe('Entity', () => {
  describe('id', () => {
    it('exposes the Identifier passed at construction', () => {
      const id = makeId('user-1');
      const product = Product.create(id, { name: 'Widget', price: 10 });
      expect(product.id.equals(id)).toBe(true);
    });

    it('stores the exact Identifier instance', () => {
      const id = makeId('user-2');
      const product = Product.create(id, { name: 'Gadget', price: 20 });
      expect(product.id).toBe(id);
    });
  });

  describe('fields on the instance', () => {
    it('exposes fields directly on the entity', () => {
      const product = Product.create(makeId(), { name: 'Widget', price: 10 });
      expect(product.name).toBe('Widget');
      expect(product.price).toBe(10);
    });

    it('allows mutation of fields (entities are mutable)', () => {
      const product = Product.create(makeId(), { name: 'Widget', price: 10 });
      product.name = 'Gadget';
      product.price = 20;
      expect(product.name).toBe('Gadget');
      expect(product.price).toBe(20);
    });
  });

  describe('equals — identity semantics', () => {
    it('returns true for same entity (referential equality)', () => {
      const product = Product.create(makeId('p1'), { name: 'A', price: 1 });
      expect(product.equals(product)).toBe(true);
    });

    it('returns true for two entities with the same ID', () => {
      const id = makeId('shared-id');
      const a = Product.create(id, { name: 'A', price: 1 });
      const b = Product.create(id, { name: 'B', price: 999 });
      expect(a.equals(b)).toBe(true);
    });

    it('returns false for two entities with different IDs, even with identical fields', () => {
      const fields = { name: 'Same', price: 42 };
      const a = Product.create(makeId('id-a'), fields);
      const b = Product.create(makeId('id-b'), fields);
      expect(a.equals(b)).toBe(false);
    });

    it('returns false when compared with null', () => {
      const product = Product.create(makeId(), { name: 'X', price: 0 });
      expect(product.equals(null)).toBe(false);
    });

    it('returns false when compared with undefined', () => {
      const product = Product.create(makeId(), { name: 'X', price: 0 });
      expect(product.equals(undefined)).toBe(false);
    });

    it('returns false when compared with a non-Entity value', () => {
      const product = Product.create(makeId(), { name: 'X', price: 0 });
      expect(product.equals({} as unknown as Entity<object>)).toBe(false);
    });

    it('compares entities of different subtypes by ID when IDs match', () => {
      const sharedId = makeId('cross-type-id');
      const product = Product.create(sharedId, { name: 'P', price: 5 });
      const order = Order.create(sharedId, { total: 100 });
      // Same ID → equals returns true (identity wins over type)
      expect(product.equals(order)).toBe(true);
    });
  });

  describe('toString', () => {
    it('returns ClassName(idValue) format', () => {
      const product = Product.create(
        Identifier.create('018f4e7a-1234-7abc-8def-0123456789ab'),
        { name: 'Widget', price: 10 },
      );
      expect(product.toString()).toBe(
        'Product(018f4e7a-1234-7abc-8def-0123456789ab)',
      );
    });
  });

  describe('validate', () => {
    it('is callable publicly', () => {
      const product = Product.create(makeId(), { name: 'Valid', price: 10 });
      expect(() => product.validate()).not.toThrow();
    });

    it('throws when invariants are violated', () => {
      // Construct without factory — no auto-validation
      const product = Product.create(makeId(), { name: '', price: -1 });
      expect(() => product.validate()).toThrow('Product name is required');
    });

    it('does NOT auto-validate during construction (factories handle it)', () => {
      // This should NOT throw — Entity constructor does not call validate
      expect(() =>
        Product.create(makeId(), { name: '', price: -1 }),
      ).not.toThrow();
    });
  });

  describe('isEntity', () => {
    it('returns true for Entity instances', () => {
      const product = Product.create(makeId(), { name: 'X', price: 1 });
      expect(Entity.isEntity(product)).toBe(true);
    });

    it('returns false for plain objects', () => {
      expect(Entity.isEntity({ id: 'x' })).toBe(false);
    });

    it('returns false for null', () => {
      expect(Entity.isEntity(null)).toBe(false);
    });

    it('returns false for undefined', () => {
      expect(Entity.isEntity(undefined)).toBe(false);
    });

    it('returns false for primitives', () => {
      expect(Entity.isEntity('string')).toBe(false);
      expect(Entity.isEntity(42)).toBe(false);
    });
  });
});
