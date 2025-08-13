import { Module, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Kafka, KafkaConfig, Producer } from 'kafkajs';

export const KAFKA_PRODUCER = 'KAFKA_PRODUCER';

@Module({
  providers: [
    {
      provide: KAFKA_PRODUCER,
      useFactory: async (): Promise<Producer> => {
        const kafkaConfig: KafkaConfig = {
          clientId: 'notification-api',
          brokers: (process.env.KAFKA_BROKERS || 'kafka:9092').split(','),
        };
        const kafka = new Kafka(kafkaConfig);
        const producer = kafka.producer();
        await producer.connect();
        return producer;
      },
    },
  ],
  exports: [KAFKA_PRODUCER],
})
export class KafkaModule implements OnModuleInit, OnModuleDestroy {
  async onModuleInit() {}
  async onModuleDestroy() {}
}
