import { Module } from '@nestjs/common';

import { CreateUserUseCase } from '../../../../application/usecases/create-user.usecase';
import { DeleteUserUseCase } from '../../../../application/usecases/delete-user.usecase';
import { GetUserUseCase } from '../../../../application/usecases/get-user.usecase';
import { UpdateUserUseCase } from '../../../../application/usecases/update-user.usecase';
import { DI_TOKENS } from '../../../configs/di-tokens';
import { UsersPrismaRepository } from '../../../database/repositories/users-repository.prisma';
import { UuidIdentifierFactory } from '../../../identifier/identifier.factory';
import { PrismaUnitOfWorkFactory } from '../../../units-of-work/unit-of-work.factory';
import { UserController } from '../../controllers/users/user.controller';

import type { IdentifierFactory } from '../../../../domain/common/identifier-factory';
import type { UserRepository } from '../../../../domain/user/user.repository';

@Module({
  controllers: [UserController],
  providers: [
    {
      provide: DI_TOKENS.USER_REPOSITORY,
      useClass: UsersPrismaRepository,
    },
    {
      provide: DI_TOKENS.IDENTIFIER_FACTORY,
      useClass: UuidIdentifierFactory,
    },
    {
      provide: DI_TOKENS.UNIT_OF_WORK_FACTORY,
      useClass: PrismaUnitOfWorkFactory,
    },
    {
      provide: CreateUserUseCase,
      useFactory: (
        userRepository: UserRepository,
        identifierFactory: IdentifierFactory,
      ): CreateUserUseCase =>
        new CreateUserUseCase(userRepository, identifierFactory),
      inject: [DI_TOKENS.USER_REPOSITORY, DI_TOKENS.IDENTIFIER_FACTORY],
    },
    {
      provide: GetUserUseCase,
      useFactory: (userRepository: UserRepository): GetUserUseCase =>
        new GetUserUseCase(userRepository),
      inject: [DI_TOKENS.USER_REPOSITORY],
    },
    {
      provide: UpdateUserUseCase,
      useFactory: (userRepository: UserRepository): UpdateUserUseCase =>
        new UpdateUserUseCase(userRepository),
      inject: [DI_TOKENS.USER_REPOSITORY],
    },
    {
      provide: DeleteUserUseCase,
      useFactory: (userRepository: UserRepository): DeleteUserUseCase =>
        new DeleteUserUseCase(userRepository),
      inject: [DI_TOKENS.USER_REPOSITORY],
    },
  ],
  exports: [DI_TOKENS.USER_REPOSITORY],
})
export class UserModule {}
