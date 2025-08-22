import { Body, Controller, Post } from '@nestjs/common';
import { LogiService } from './logi.service';

@Controller('logi')
export class LogiController {
  constructor(private readonly logiService: LogiService) {}

  @Post()
  async writeLog(@Body('message') message: string) {
    await this.logiService.appendLogV2(message);
    return { status: 'ok', message: 'Записано в лог' };
  }
}
