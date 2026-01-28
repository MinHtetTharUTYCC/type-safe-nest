import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: "OK",
      service: "NestJS type-safe API",
      timestamp: new Date().toISOString()
    };
  }
}
