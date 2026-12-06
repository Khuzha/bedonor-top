import { Injectable } from '@nestjs/common';

import { PrismaService } from '../database/orm/prisma.service';

import type { UnitOfWork } from '../../application/transaction/unit-of-work';

@Injectable()
export class PrismaUnitOfWork implements UnitOfWork {
  public constructor(private readonly prisma: PrismaService) {}

  public async execute<T>(
    work: (uow: UnitOfWork) => Promise<T>,
  ): Promise<T> {
    return this.prisma.$transaction(async () => work(this));
  }
}
