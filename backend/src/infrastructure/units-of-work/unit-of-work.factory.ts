import { Injectable } from '@nestjs/common';

import { PrismaUnitOfWork } from './unit-of-work.prisma';
import { PrismaService } from '../database/orm/prisma.service';

import type { UnitOfWork, UnitOfWorkFactory } from '../../application/transaction/unit-of-work';

@Injectable()
export class PrismaUnitOfWorkFactory implements UnitOfWorkFactory {
  public constructor(private readonly prisma: PrismaService) {}

  public create(): UnitOfWork {
    return new PrismaUnitOfWork(this.prisma);
  }
}
