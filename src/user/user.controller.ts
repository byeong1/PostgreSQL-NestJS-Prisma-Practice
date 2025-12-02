import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { UserService } from './user.service';

@Controller('user')
export class UserController {
  constructor(private userService: UserService) {}

  @Get()
  async findAll() {
    return this.userService.findAll();
  }

  @Get('search')
  async findByTag(@Query('tag') tag: string) {
    return this.userService.findByTag(tag);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Post()
  async create(
    @Body()
    body: {
      email: string;
      name: string;
      role?: 'USER' | 'ADMIN' | 'MODERATOR';
      tags?: string[];
      profile?: object;
    },
  ) {
    return this.userService.create(body);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body()
    body: {
      email?: string;
      name?: string;
      role?: 'USER' | 'ADMIN' | 'MODERATOR';
      tags?: string[];
      profile?: object;
    },
  ) {
    return this.userService.update(id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.userService.delete(id);
  }

  @Post('with-post')
  async createWithPost(
    @Body()
    body: {
      email: string;
      name: string;
      postTitle: string;
      postContent?: string;
    },
  ) {
    return this.userService.createWithPost(body);
  }
}
