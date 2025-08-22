import { Module } from '@nestjs/common';
import { LogiService } from './logi.service';
import { LogiController } from './logi.controller';

@Module({
  controllers: [LogiController],
  providers: [LogiService],
})
export class LogiModule {}
