import {
  Body,
  ConflictException,
  Controller,
  Delete,
  Get,
  HttpCode,
  NotFoundException,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserPresenter } from './user.presenter';
import { CreateUserUseCase } from '../../../../application/usecases/create-user.usecase';
import { DeleteUserUseCase } from '../../../../application/usecases/delete-user.usecase';
import { GetUserUseCase } from '../../../../application/usecases/get-user.usecase';
import { UpdateUserUseCase } from '../../../../application/usecases/update-user.usecase';
import { UserEmail } from '../../../../domain/user/value-objects/user-email.vo';
import { UserPassword } from '../../../../domain/user/value-objects/user-password.vo';

import type { UserResponse } from './user.presenter';

@ApiTags('Users')
@Controller('users')
export class UserController {
  public constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserUseCase: GetUserUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
    private readonly deleteUserUseCase: DeleteUserUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new user' })
  @ApiResponse({ status: 201, description: 'User created' })
  @ApiResponse({ status: 409, description: 'Email already in use' })
  public async create(
    @Body() dto: CreateUserDto,
  ): Promise<UserResponse> {
    try {
      const user = await this.createUserUseCase.execute({
        email: UserEmail.create(dto.email),
        password: UserPassword.create(dto.password),
      });

      return UserPresenter.toResponse(user);
    } catch (error: unknown) {
      if (error instanceof Error && error.message.includes('already exists')) {
        throw new ConflictException(error.message);
      }
      throw error;
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  public async findById(
    @Param('id') id: string,
  ): Promise<UserResponse> {
    const user = await this.getUserUseCase.execute(id);

    if (!user) {
      throw new NotFoundException(`User with id "${id}" not found`);
    }

    return UserPresenter.toResponse(user);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a user' })
  @ApiResponse({ status: 200, description: 'User updated' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @ApiResponse({ status: 409, description: 'Email already in use' })
  public async update(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
  ): Promise<UserResponse> {
    try {
      const user = await this.updateUserUseCase.execute({
        id,
        email: dto.email ? UserEmail.create(dto.email) : undefined,
        password: dto.password ? UserPassword.create(dto.password) : undefined,
      });

      return UserPresenter.toResponse(user);
    } catch (error: unknown) {
      if (error instanceof Error && error.message.includes('not found')) {
        throw new NotFoundException(error.message);
      }
      if (error instanceof Error && error.message.includes('already exists')) {
        throw new ConflictException(error.message);
      }
      throw error;
    }
  }

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Delete a user' })
  @ApiResponse({ status: 204, description: 'User deleted' })
  @ApiResponse({ status: 404, description: 'User not found' })
  public async remove(
    @Param('id') id: string,
  ): Promise<void> {
    try {
      await this.deleteUserUseCase.execute(id);
    } catch (error: unknown) {
      if (error instanceof Error && error.message.includes('not found')) {
        throw new NotFoundException(error.message);
      }
      throw error;
    }
  }
}
