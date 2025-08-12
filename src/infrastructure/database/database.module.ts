import { Module } from '@nestjs/common';
import { db } from '../../db';
import { DRIZZLE_DB } from './database.constants';

@Module({
  providers: [
    {
      provide: DRIZZLE_DB,
      useValue: db,
    },
  ],
  exports: [DRIZZLE_DB],
})
export class DatabaseModule {}
