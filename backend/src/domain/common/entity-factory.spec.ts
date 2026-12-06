import { Entity } from './entity';
import { EntityFactory } from './entity-factory';
import { Identifier } from './identifier';
import { IdentifierFactory } from './identifier-factory';

// --- Test doubles ---

interface WidgetFields {
  label: string;
  weight: number;
}

class Widget extends Entity<WidgetFields> {
  public declare label: string;
  public declare weight: number;

  public validate(): void {
    if (!this.label || this.label.trim().length === 0) {
      throw new Error('Widget label is required');
    }
    if (this.weight <= 0) {
      throw new Error('Widget weight must be positive');
    }
  }
}

interface CreateWidgetInput {
  label: string;
  weight: number;
}

class WidgetFactory extends EntityFactory<Widget, CreateWidgetInput> {
  protected build(id: Identifier, input: CreateWidgetInput): Widget {
    return new Widget(id, { label: input.label, weight: input.weight });
  }
}

// Stub IdentifierFactory that returns predictable IDs
class StubIdentifierFactory extends IdentifierFactory {
  private counter = 0;

  public generate(): Identifier {
    this.counter++;
    return Identifier.create(`stub-id-${this.counter}`);
  }
}

// --- Tests ---

describe('EntityFactory', () => {
  let idFactory: StubIdentifierFactory;
  let widgetFactory: WidgetFactory;

  beforeEach(() => {
    idFactory = new StubIdentifierFactory();
    widgetFactory = new WidgetFactory(idFactory);
  });

  describe('create', () => {
    it('generates a unique ID via IdentifierFactory', () => {
      const widget = widgetFactory.create({ label: 'Sprocket', weight: 5 });
      expect(widget.id.value).toBe('stub-id-1');
    });

    it('assigns the input fields to the entity', () => {
      const widget = widgetFactory.create({ label: 'Sprocket', weight: 5 });
      expect(widget.label).toBe('Sprocket');
      expect(widget.weight).toBe(5);
    });

    it('calls validate() and rejects invalid state', () => {
      expect(() =>
        widgetFactory.create({ label: '', weight: 5 }),
      ).toThrow('Widget label is required');

      expect(() =>
        widgetFactory.create({ label: 'OK', weight: -1 }),
      ).toThrow('Widget weight must be positive');
    });

    it('returns a valid entity when input is correct', () => {
      const widget = widgetFactory.create({ label: 'Gear', weight: 2.5 });
      expect(Entity.isEntity(widget)).toBe(true);
      expect(widget.label).toBe('Gear');
      expect(widget.weight).toBe(2.5);
    });

    it('generates distinct IDs for successive calls', () => {
      const a = widgetFactory.create({ label: 'A', weight: 1 });
      const b = widgetFactory.create({ label: 'B', weight: 2 });
      expect(a.id.equals(b.id)).toBe(false);
    });
  });
});
