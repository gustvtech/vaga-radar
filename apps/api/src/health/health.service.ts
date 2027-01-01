import { Injectable } from '@nestjs/common';

export interface HealthStatus {
  status: 'ok';
  service: 'vaga-radar-api';
}

@Injectable()
export class HealthService {
  check(): HealthStatus {
    return { status: 'ok', service: 'vaga-radar-api' };
  }
}
