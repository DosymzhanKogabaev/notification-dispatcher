import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { NotificationsRepository } from './notifications.repository';

@Injectable()
export class NotificationsService {
  constructor(
    private readonly repo: NotificationsRepository,
    private readonly usersService: UsersService,
  ) {}

  async create(dto: CreateNotificationDto) {
    const user = await this.usersService.findById(dto.userId);
    if (!user) {
      throw new NotFoundException(`User ${dto.userId} not found`);
    }
    return this.repo.create(dto);
  }

  async getStatus(id: number) {
    const row = await this.repo.findById(id);
    if (!row) throw new NotFoundException('Notification not found');
    return { id: row.id, status: row.status, attempts: row.attempts };
  }
}
