import { UuidIdentifierFactory } from './identifier.factory';
import { Identifier } from '../../domain/common/identifier';

const UUID_V7_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

describe('UuidIdentifierFactory', () => {
  let factory: UuidIdentifierFactory;

  beforeEach(() => {
    factory = new UuidIdentifierFactory();
  });

  it('generates a valid Identifier', () => {
    const id = factory.generate();
    expect(id).toBeInstanceOf(Identifier);
  });

  it('generates a UUIDv7 string', () => {
    const id = factory.generate();
    expect(id.value).toMatch(UUID_V7_REGEX);
  });

  it('generates unique IDs on successive calls', () => {
    const ids = Array.from({ length: 20 }, () => factory.generate().value);
    const unique = new Set(ids);
    expect(unique.size).toBe(20);
  });

  it('generates IDs that are lexicographically ordered over time', () => {
    const ids: string[] = [];
    for (let i = 0; i < 10; i++) {
      ids.push(factory.generate().value);
    }
    const sorted = [...ids].sort();
    expect(ids).toEqual(sorted);
  });
});
