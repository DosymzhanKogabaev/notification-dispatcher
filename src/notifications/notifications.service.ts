import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { Producer } from 'kafkajs';
import { KAFKA_PRODUCER } from '../infrastructure/kafka/kafka.module';
import { UsersService } from '../users/users.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { NotificationCreatedEvent } from './events/notification-created.event';
import { NotificationsRepository } from './notifications.repository';

@Injectable()
export class NotificationsService {
  private readonly topic =
    process.env.KAFKA_NOTIFICATIONS_TOPIC || 'notifications';

  constructor(
    private readonly repo: NotificationsRepository,
    private readonly usersService: UsersService,
    @Inject(KAFKA_PRODUCER) private readonly producer: Producer,
  ) {}

  async create(dto: CreateNotificationDto) {
    const user = await this.usersService.findById(dto.userId);
    if (!user) {
      throw new NotFoundException(`User ${dto.userId} not found`);
    }
    const row = await this.repo.create(dto);

    const event: NotificationCreatedEvent = {
      id: row.id,
      userId: row.userId,
      type: row.type,
      message: row.message,
      attempt: row.attempts ?? 0,
      createdAt: row.createdAt.toISOString(),
    };

    await this.producer.send({
      topic: this.topic,
      messages: [{ key: String(row.id), value: JSON.stringify(event) }],
    });

    return row;
  }

  async getStatus(id: number) {
    const row = await this.repo.findById(id);
    if (!row) throw new NotFoundException('Notification not found');
    return { id: row.id, status: row.status, attempts: row.attempts };
  }
}
