import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LogiModule } from './logi/logi.module';

@Module({
  imports: [LogiModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
