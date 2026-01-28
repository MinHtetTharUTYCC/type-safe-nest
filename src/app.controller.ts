import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { AppService } from './app.service';
import { SuccessResponseInterceptor } from './common/interceptor/success-response.interceptor';
import { ApiTypeSafeResponse } from './common/decorator/swagger-decorator';
import { HealthDto } from './dto/response/app-dto';
import { ApiExtraModels } from '@nestjs/swagger';

@Controller()
@UseInterceptors(SuccessResponseInterceptor)
@ApiExtraModels(HealthDto)
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get('health')
  @ApiTypeSafeResponse(HealthDto)
  getHealth() {
    return this.appService.getHealth();
  }
}
