import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import type { DrizzleDb } from '../db';
import { users } from '../db/schema';
import { DRIZZLE_DB } from '../infrastructure/database/database.constants';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersRepository {
  constructor(@Inject(DRIZZLE_DB) private readonly db: DrizzleDb) {}

  async findById(id: number) {
    const [user] = await this.db.select().from(users).where(eq(users.id, id));
    return user ?? null;
  }

  async create(dto: CreateUserDto) {
    const [row] = await this.db
      .insert(users)
      .values({
        email: dto.email,
        phone: dto.phone,
        preferredType: dto.preferredType,
      })
      .returning();
    return row;
  }
}
