import { Client } from '@elastic/elasticsearch';
import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class LogiService {
  private client = new Client({
    node: 'http://localhost:9200',
    headers: {
      Accept: 'application/vnd.elasticsearch+json; compatible-with=8',
      'Content-Type': 'application/vnd.elasticsearch+json; compatible-with=8',
    },
  });
  private logFilePath = path.join(__dirname, '../../logs/logs.txt');

  async appendLog(message: string) {
    const timestamp = new Date().toISOString();
    const logLine = `[${timestamp}] ${message}\n`;

    fs.mkdirSync(path.dirname(this.logFilePath), { recursive: true });

    fs.appendFileSync(this.logFilePath, logLine, 'utf8');
  }

  async appendLogV2(message: string) {
    const timestamp = new Date().toISOString();
    await this.client.index({
      index: 'logs',
      document: {
        timestamp: timestamp,
        message: message,
      },
    });
  }
}
