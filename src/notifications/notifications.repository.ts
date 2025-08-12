import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import type { DrizzleDb } from '../db';
import { notifications } from '../db/schema';
import { DRIZZLE_DB } from '../infrastructure/database/database.constants';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationsRepository {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDb) {}

  async findById(id: number) {
    const [row] = await this.db
      .select()
      .from(notifications)
      .where(eq(notifications.id, id));
    return row ?? null;
  }

  async create(dto: CreateNotificationDto) {
    const [row] = await this.db
      .insert(notifications)
      .values({
        userId: dto.userId,
        type: dto.type,
        message: dto.message,
      })
      .returning();
    return row;
  }
}
