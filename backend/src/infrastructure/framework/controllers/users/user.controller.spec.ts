import { ConflictException, NotFoundException } from '@nestjs/common';

import { UserController } from './user.controller';
import { UserEmail } from '../../../../domain/user/value-objects/user-email.vo';
import { UserPassword } from '../../../../domain/user/value-objects/user-password.vo';

import type { CreateUserUseCase } from '../../../../application/usecases/create-user.usecase';
import type { DeleteUserUseCase } from '../../../../application/usecases/delete-user.usecase';
import type { GetUserUseCase } from '../../../../application/usecases/get-user.usecase';
import type { UpdateUserUseCase } from '../../../../application/usecases/update-user.usecase';
import type { Identifier } from '../../../../domain/common/identifier';
import type { User } from '../../../../domain/user/user.entity';

function createMockUser(overrides: Partial<User> = {}): User {
  const now = new Date('2024-01-01T00:00:00.000Z');
  return {
    id: { value: 'test-id' } as Identifier,
    email: UserEmail.create('test@example.com'),
    password: UserPassword.create('secureP@ss1'),
    createdAt: now,
    updatedAt: now,
    ...overrides,
  } as unknown as User;
}

describe('UserController', () => {
  let controller: UserController;
  let mockCreateUserUseCase: jest.Mocked<CreateUserUseCase>;
  let mockGetUserUseCase: jest.Mocked<GetUserUseCase>;
  let mockUpdateUserUseCase: jest.Mocked<UpdateUserUseCase>;
  let mockDeleteUserUseCase: jest.Mocked<DeleteUserUseCase>;

  beforeEach(() => {
    mockCreateUserUseCase = { execute: jest.fn() } as any;
    mockGetUserUseCase = { execute: jest.fn() } as any;
    mockUpdateUserUseCase = { execute: jest.fn() } as any;
    mockDeleteUserUseCase = { execute: jest.fn() } as any;

    controller = new UserController(
      mockCreateUserUseCase,
      mockGetUserUseCase,
      mockUpdateUserUseCase,
      mockDeleteUserUseCase,
    );
  });

  describe('create', () => {
    it('should create and return a user', async () => {
      const mockUser = createMockUser();
      mockCreateUserUseCase.execute.mockResolvedValue(mockUser);

      const result = await controller.create({
        email: 'test@example.com',
        password: 'secureP@ss1',
      });

      expect(result).toEqual({
        id: 'test-id',
        email: 'test@example.com',
        createdAt: '2024-01-01T00:00:00.000Z',
        updatedAt: '2024-01-01T00:00:00.000Z',
      });
    });

    it('should throw ConflictException when email exists', async () => {
      mockCreateUserUseCase.execute.mockRejectedValue(
        new Error('User with this email already exists'),
      );

      await expect(
        controller.create({ email: 'test@example.com', password: 'secureP@ss1' }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('findById', () => {
    it('should return a user by id', async () => {
      const mockUser = createMockUser();
      mockGetUserUseCase.execute.mockResolvedValue(mockUser);

      const result = await controller.findById('test-id');

      expect(result.id).toBe('test-id');
      expect(result.email).toBe('test@example.com');
    });

    it('should throw NotFoundException when user not found', async () => {
      mockGetUserUseCase.execute.mockResolvedValue(null);

      await expect(controller.findById('missing-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });

  describe('update', () => {
    it('should update email and return updated user', async () => {
      const updatedAt = new Date('2024-06-01T00:00:00.000Z');
      const mockUser = createMockUser({
        email: UserEmail.create('new@example.com'),
        updatedAt,
      });
      mockUpdateUserUseCase.execute.mockResolvedValue(mockUser);

      const result = await controller.update('test-id', { email: 'new@example.com' });

      expect(result.id).toBe('test-id');
      expect(result.email).toBe('new@example.com');
      expect(result.updatedAt).toBe('2024-06-01T00:00:00.000Z');
    });

    it('should throw NotFoundException when user not found', async () => {
      mockUpdateUserUseCase.execute.mockRejectedValue(
        new Error('User with id "missing-id" not found'),
      );

      await expect(
        controller.update('missing-id', { email: 'new@example.com' }),
      ).rejects.toThrow(NotFoundException);
    });

    it('should throw ConflictException when email already in use', async () => {
      mockUpdateUserUseCase.execute.mockRejectedValue(
        new Error('User with this email already exists'),
      );

      await expect(
        controller.update('test-id', { email: 'taken@example.com' }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('remove', () => {
    it('should delete a user and return nothing', async () => {
      mockDeleteUserUseCase.execute.mockResolvedValue(undefined);

      const result = await controller.remove('test-id');

      expect(result).toBeUndefined();
      expect(mockDeleteUserUseCase.execute).toHaveBeenCalledWith('test-id');
    });

    it('should throw NotFoundException when user not found', async () => {
      mockDeleteUserUseCase.execute.mockRejectedValue(
        new Error('User with id "missing-id" not found'),
      );

      await expect(controller.remove('missing-id')).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
