/**
 * Unit of Work interface — transactional boundary abstraction.
 *
 * Use cases that need atomicity receive a UoW, not individual repositories.
 * The infrastructure layer implements this using Prisma transactions.
 *
 * No NestJS imports — this is a pure application-layer interface.
 */
export interface UnitOfWork {
  execute<T>(work: (uow: UnitOfWork) => Promise<T>): Promise<T>;
}

/**
 * Factory interface for creating UoW instances.
 *
 * Injected into use cases that need transactional consistency.
 */
export interface UnitOfWorkFactory {
  create(): UnitOfWork;
}
