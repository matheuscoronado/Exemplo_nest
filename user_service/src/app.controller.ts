import { Controller, Get } from '@nestjs/common';
import { AppService, User } from './app.service';
import { MessagePattern } from '@nestjs/microservices/decorators/message-pattern.decorator';


@Controller()
export class AppController {

  constructor(private readonly appService: AppService) { }

  @MessagePattern({ cmd: 'create_user' })
  createUser(data: Omit<User, 'id'>) 
  {
    return this.appService.createUser(data);
  }
}
