import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  Consumer,
  EachMessagePayload,
  Kafka,
  Producer,
  RecordMetadata,
} from 'kafkajs';

@Injectable()
export class KafkaService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(KafkaService.name);

  private kafka: Kafka;
  private producer: Producer;
  private consumers: Map<string, Consumer> = new Map();

  constructor(private readonly configService: ConfigService) {}

  async onModuleInit() {
    await this.connect();
  }

  async onModuleDestroy() {
    await this.disconnect();
  }

  async connect() {
    this.kafka = new Kafka({
      clientId: this.configService.get<string>('KAFKA_CLIENT_ID', 'raven'),
      brokers: this.configService
        .get<string>('KAFKA_BROKERS', 'localhost:9092')
        .split(','),
    });

    this.producer = this.kafka.producer();
    await this.producer.connect();
    this.logger.log('Kafka producer connected');
  }

  async disconnect() {
    await this.producer?.disconnect();

    for (const [groupId, consumer] of this.consumers) {
      await consumer.disconnect();
      this.logger.log(`Consumer [${groupId}] disconnected`);
    }

    this.consumers.clear();
  }

  /**
   * Publish a message to a Kafka topic.
   * @param topic  Target topic name
   * @param value  Message payload
   * @param key    Optional partition key
   */
  async produce(
    topic: string,
    value: string | Record<string, unknown>,
    key?: string,
  ): Promise<RecordMetadata[]> {
    const serialised =
      typeof value === 'string' ? value : JSON.stringify(value);

    const result = await this.producer.send({
      topic,
      messages: [{ key, value: serialised }],
    });

    this.logger.debug(`Produced to [${topic}]: ${serialised}`);
    return result;
  }

  /**
   * Subscribe to a topic and process each incoming message.
   * A single consumer per groupId is reused if already registered.
   *
   * @param topic    Topic to subscribe to
   * @param groupId  Consumer group identifier
   * @param handler  Async callback invoked for every message
   * @param fromBeginning  Whether to start from the earliest offset (default: false)
   */
  async consume(
    topic: string,
    groupId: string,
    handler: (payload: EachMessagePayload) => Promise<void>,
    fromBeginning = false,
  ): Promise<void> {
    let consumer = this.consumers.get(groupId);

    if (!consumer) {
      consumer = this.kafka.consumer({ groupId });
      await consumer.connect();
      this.consumers.set(groupId, consumer);
      this.logger.log(`Consumer [${groupId}] connected`);
    }

    await consumer.subscribe({ topic, fromBeginning });

    await consumer.run({
      eachMessage: async (payload) => {
        try {
          await handler(payload);
        } catch (err) {
          this.logger.error(
            `Error handling message from [${topic}]: ${(err as Error).message}`,
            (err as Error).stack,
          );
        }
      },
    });

    this.logger.log(`Consuming topic [${topic}] with group [${groupId}]`);
  }
}
