/**
 * DI tokens for binding domain interfaces to infrastructure implementations.
 *
 * These symbols are used in NestJS custom providers to inject
 * dependencies into plain (non-decorated) application-layer classes.
 */
export const DI_TOKENS = {
  USER_REPOSITORY: Symbol('USER_REPOSITORY'),
  IDENTIFIER_FACTORY: Symbol('IDENTIFIER_FACTORY'),
  UNIT_OF_WORK_FACTORY: Symbol('UNIT_OF_WORK_FACTORY'),
} as const;
