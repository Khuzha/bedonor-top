import { Injectable } from '@nestjs/common';

import { UserMapper } from '../../mappers/user.mapper';
import { PrismaService } from '../orm/prisma.service';

import type { User } from '../../../domain/user/user.entity';
import type { UserRepository } from '../../../domain/user/user.repository';
import type { UserEmail } from '../../../domain/user/value-objects/user-email.vo';

@Injectable()
export class UsersPrismaRepository implements UserRepository {
  public constructor(private readonly prisma: PrismaService) {}

  public async findById(id: string): Promise<User | null> {
    const record = await this.prisma.user.findUnique({
      where: { id },
    });

    return record ? UserMapper.toDomain(record) : null;
  }

  public async findByEmail(email: UserEmail): Promise<User | null> {
    const record = await this.prisma.user.findUnique({
      where: { email: email.value },
    });

    return record ? UserMapper.toDomain(record) : null;
  }

  public async save(user: User): Promise<void> {
    const data = UserMapper.toPersistence(user);

    await this.prisma.user.upsert({
      where: { id: data.id },
      create: data,
      update: {
        email: data.email,
        password: data.password,
        updatedAt: data.updatedAt,
      },
    });
  }

  public async delete(id: string): Promise<void> {
    await this.prisma.user.delete({
      where: { id },
    });
  }
}
