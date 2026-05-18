import { Injectable } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { execa } from 'execa';
import { existsSync } from 'fs';
import { readFile } from 'fs/promises';
import fg from 'fast-glob';
import { KafkaService } from 'src/kafka/kafka.service';

@Injectable()
export class SchedulerService {
  constructor(private readonly kafkaService: KafkaService) {}

  @Cron(CronExpression.EVERY_10_MINUTES)
  async syncMaltrailFeeds() {
    const repoPath = '/feed/maltrail';

    if (!existsSync(repoPath)) {
      await execa('git', [
        'clone',
        'https://github.com/stamparm/maltrail.git',
        repoPath,
      ]);
    } else {
      await execa('git', ['pull'], {
        cwd: repoPath,
      });
    }

    await this.parseFeeds(repoPath);
  }

  async parseFeeds(basePath: string) {
    const files = await fg([`${basePath}/trails/static/**/*.txt`]);

    for (const file of files) {
      const content = await readFile(file, 'utf8');

      const lines = content.split('\n');

      for (const line of lines) {
        const value = line.trim();

        if (!value || value.startsWith('#')) {
          continue;
        }

        await this.kafkaService.produce('ioc.raw', {
          source: 'maltrail',
          value,
          file,
        });
      }
    }
  }
}
