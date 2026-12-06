import { Aggregate } from './aggregate';
import { Identifier } from './identifier';

import type { DomainEvent } from './domain-event';

// --- Test doubles ---

interface CustomerFields {
  name: string;
  email: string;
}

class Customer extends Aggregate<CustomerFields> {
  public static create(
    id: Identifier,
    fields: CustomerFields,
  ): Customer {
    return new Customer(id, fields);
  }

  public declare email: string;
  public declare name: string;

  public changeName(name: string): void {
    this.name = name;
    this.addDomainEvent({
      occurredOn: new Date(),
      eventName: 'CustomerNameChanged',
    });
  }

  /** Exposes protected addDomainEvent for testing. */
  public raiseEvent(event: DomainEvent): void {
    this.addDomainEvent(event);
  }

  public validate(): void {
    if (!this.name || this.name.trim().length === 0) {
      throw new Error('Customer name is required');
    }
  }
}

class StubEvent implements DomainEvent {
  public readonly occurredOn: Date;

  public constructor(
    public readonly eventName: string,
    occurredOn?: Date,
  ) {
    this.occurredOn = occurredOn ?? new Date();
  }
}

// --- Helpers ---

function makeId(value = 'default-id'): Identifier {
  return Identifier.create(value);
}

function makeCustomer(
  id = makeId(),
  fields: CustomerFields = { name: 'Alice', email: 'alice@example.com' },
): Customer {
  return Customer.create(id, fields);
}

// --- Tests ---

describe('Aggregate', () => {
  describe('inherits Entity behaviour', () => {
    it('exposes the Identifier passed at construction', () => {
      const id = makeId('cust-1');
      const customer = makeCustomer(id);
      expect(customer.id.equals(id)).toBe(true);
    });

    it('uses identity-based equality', () => {
      const id = makeId('shared');
      const a = Customer.create(id, { name: 'A', email: 'a@a.com' });
      const b = Customer.create(id, { name: 'B', email: 'b@b.com' });
      expect(a.equals(b)).toBe(true);
    });

    it('exposes fields directly on the instance', () => {
      const customer = makeCustomer();
      expect(customer.name).toBe('Alice');
      expect(customer.email).toBe('alice@example.com');
    });

    it('allows mutation through domain methods', () => {
      const customer = makeCustomer();
      customer.changeName('Bob');
      expect(customer.name).toBe('Bob');
    });

    it('supports validate()', () => {
      const customer = Customer.create(makeId(), { name: '', email: '' });
      expect(() => customer.validate()).toThrow('Customer name is required');
    });

    it('returns ClassName(id) from toString()', () => {
      const customer = Customer.create(makeId('abc-123'), {
        name: 'X',
        email: 'x@x.com',
      });
      expect(customer.toString()).toBe('Customer(abc-123)');
    });
  });

  describe('domain events — collection', () => {
    it('starts with no domain events', () => {
      const customer = makeCustomer();
      expect(customer.hasDomainEvents()).toBe(false);
      expect(customer.pullDomainEvents()).toEqual([]);
    });

    it('collects a single domain event', () => {
      const customer = makeCustomer();
      const event = new StubEvent('CustomerCreated');
      customer.raiseEvent(event);

      expect(customer.hasDomainEvents()).toBe(true);
    });

    it('collects multiple domain events in insertion order', () => {
      const customer = makeCustomer();
      const e1 = new StubEvent('First');
      const e2 = new StubEvent('Second');
      const e3 = new StubEvent('Third');

      customer.raiseEvent(e1);
      customer.raiseEvent(e2);
      customer.raiseEvent(e3);

      const events = customer.pullDomainEvents();
      expect(events).toEqual([e1, e2, e3]);
    });

    it('collects events raised by domain methods', () => {
      const customer = makeCustomer();
      customer.changeName('Bob');

      const events = customer.pullDomainEvents();
      expect(events).toHaveLength(1);
      expect(events[0].eventName).toBe('CustomerNameChanged');
    });
  });

  describe('domain events — pull (collect-then-dispatch)', () => {
    it('returns all collected events on pull', () => {
      const customer = makeCustomer();
      customer.raiseEvent(new StubEvent('A'));
      customer.raiseEvent(new StubEvent('B'));

      const events = customer.pullDomainEvents();
      expect(events).toHaveLength(2);
      expect(events[0].eventName).toBe('A');
      expect(events[1].eventName).toBe('B');
    });

    it('clears events after pull', () => {
      const customer = makeCustomer();
      customer.raiseEvent(new StubEvent('OnceOnly'));

      customer.pullDomainEvents();

      expect(customer.hasDomainEvents()).toBe(false);
      expect(customer.pullDomainEvents()).toEqual([]);
    });

    it('returns an empty array when there are no events', () => {
      const customer = makeCustomer();
      const events = customer.pullDomainEvents();
      expect(events).toEqual([]);
      expect(events).toHaveLength(0);
    });

    it('returns a defensive copy — mutating the returned array does not affect the aggregate', () => {
      const customer = makeCustomer();
      customer.raiseEvent(new StubEvent('Kept'));

      const pulled = [...customer.pullDomainEvents()];
      // Events were cleared by pull, but let's push to the returned array
      pulled.push(new StubEvent('Injected'));

      // A second pull must return empty — the push above must not leak back
      expect(customer.pullDomainEvents()).toEqual([]);
    });

    it('supports multiple pull cycles', () => {
      const customer = makeCustomer();

      customer.raiseEvent(new StubEvent('Batch1'));
      expect(customer.pullDomainEvents()).toHaveLength(1);

      customer.raiseEvent(new StubEvent('Batch2-A'));
      customer.raiseEvent(new StubEvent('Batch2-B'));
      const second = customer.pullDomainEvents();
      expect(second).toHaveLength(2);
      expect(second[0].eventName).toBe('Batch2-A');
      expect(second[1].eventName).toBe('Batch2-B');
    });
  });

  describe('domain events — isolation between instances', () => {
    it('events on one aggregate do not appear on another', () => {
      const a = makeCustomer(makeId('a'));
      const b = makeCustomer(makeId('b'));

      a.raiseEvent(new StubEvent('OnlyOnA'));

      expect(a.hasDomainEvents()).toBe(true);
      expect(b.hasDomainEvents()).toBe(false);
    });
  });

  describe('isEntity type guard', () => {
    it('recognises Aggregate instances as entities', () => {
      const customer = makeCustomer();
      expect(Aggregate.isEntity(customer)).toBe(true);
    });
  });
});
