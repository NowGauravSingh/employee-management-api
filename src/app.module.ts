import {
  Module,
  NestModule,
  MiddlewareConsumer,
} from '@nestjs/common';

import { EmployeeModule } from './employee/employee.module';
import { LoggerMiddleware } from './logger/logger.middleware';

@Module({
  imports: [EmployeeModule],
})
export class AppModule implements NestModule {

  configure(
    consumer: MiddlewareConsumer,
  ) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes('employee');
  }
}