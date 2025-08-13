export interface NotificationCreatedEvent {
  id: number;
  userId: number;
  type: 'email' | 'sms';
  message: string;
  attempt: number;
  createdAt: string;
}
