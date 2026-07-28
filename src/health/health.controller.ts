import { Controller, Get } from '@nestjs/common';
import { HealthService } from './health.service';
import { HealthApi, HealthCheckApi } from './health.swagger';

@HealthApi()
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @HealthCheckApi()
  check() {
    return this.healthService.check();
  }
}
