import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PostService {
  constructor(private prisma: PrismaService) {}

  // 전체 조회
  findAll = async () => {
    return this.prisma.post.findMany({
      include: { author: true },
    });
  };

  // 단일 조회
  findOne = async (id: string) => {
    return this.prisma.post.findUnique({
      where: { id },
      include: { author: true },
    });
  };

  // 생성
  create = async (data: {
    title: string;
    content?: string;
    metadata?: object;
    published?: boolean;
    authorId: string;
  }) => {
    return this.prisma.post.create({ data });
  };

  // 수정
  update = async (
    id: string,
    data: {
      title?: string;
      content?: string;
      metadata?: object;
      published?: boolean;
    },
  ) => {
    return this.prisma.post.update({
      where: { id },
      data,
    });
  };

  // 삭제
  delete = async (id: string) => {
    return this.prisma.post.delete({
      where: { id },
    });
  };

  // JSONB 검색 (PostgreSQL 기능)
  findByMetadata = async (key: string, value: string) => {
    return this.prisma.post.findMany({
      where: {
        metadata: {
          path: [key],
          equals: value,
        },
      },
    });
  };
}
