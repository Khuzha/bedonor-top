import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { appConfig } from '../configs/config-container';
import { validate } from '../configs/env.validation';
import { DatabaseModule } from '../database/database.module';
import { AppController } from './controllers/app.controller';
import { UserModule } from './di/modules/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
      validate,
    }),
    DatabaseModule,
    UserModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
