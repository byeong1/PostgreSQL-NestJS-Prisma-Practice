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
import { PostService } from './post.service';

@Controller('post')
export class PostController {
  constructor(private postService: PostService) {}

  @Get()
  async findAll() {
    return this.postService.findAll();
  }

  @Get('search')
  async findByMetadata(
    @Query('key') key: string,
    @Query('value') value: string,
  ) {
    return this.postService.findByMetadata(key, value);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.postService.findOne(id);
  }

  @Post()
  async create(
    @Body()
    body: {
      title: string;
      content?: string;
      metadata?: object;
      published?: boolean;
      authorId: string;
    },
  ) {
    return this.postService.create(body);
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body()
    body: {
      title?: string;
      content?: string;
      metadata?: object;
      published?: boolean;
    },
  ) {
    return this.postService.update(id, body);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.postService.delete(id);
  }
}
