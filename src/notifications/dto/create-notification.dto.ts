import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
} from 'class-validator';

export enum NotificationTypeDto {
  email = 'email',
  sms = 'sms',
}

export class CreateNotificationDto {
  @IsInt()
  @IsPositive()
  userId!: number;

  @IsEnum(NotificationTypeDto)
  type!: NotificationTypeDto;

  @IsString()
  @IsNotEmpty()
  message!: string;
}
