import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from 'src/common/entities/base-entity';

@Entity('ioc')
export class IocEntity extends BaseEntity {
  @Column({ type: 'varchar', length: 255 })
  type: string;

  @Column({ type: 'varchar', length: 255 })
  value: string;

  @Column({ type: 'varchar', length: 255 })
  severity: string;

  @Column({ nullable: true })
  confidence: number;

  @Column({ nullable: true })
  firstSeen: Date;

  @Column({ nullable: true })
  lastSeen: Date;

  @Column({ nullable: true })
  source: string;

  @Column({ nullable: true })
  publisher: number;

  @Column({ nullable: true })
  status: string;

  @Column({ type: 'jsonb', nullable: true })
  tags: string[];

  @Column({ type: 'jsonb', nullable: true })
  metadata: Record<string, any>;
}
