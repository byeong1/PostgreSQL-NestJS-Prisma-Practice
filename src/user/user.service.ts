import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  // 전체 조회
  findAll = async () => {
    return this.prisma.user.findMany({
      include: { posts: true },
    });
  };

  // 단일 조회
  findOne = async (id: string) => {
    return this.prisma.user.findUnique({
      where: { id },
      include: { posts: true },
    });
  };

  // 생성
  create = async (data: {
    email: string;
    name: string;
    role?: 'USER' | 'ADMIN' | 'MODERATOR';
    tags?: string[];
    profile?: object;
  }) => {
    return this.prisma.user.create({ data });
  };

  // 수정
  update = async (
    id: string,
    data: {
      email?: string;
      name?: string;
      role?: 'USER' | 'ADMIN' | 'MODERATOR';
      tags?: string[];
      profile?: object;
    },
  ) => {
    return this.prisma.user.update({
      where: { id },
      data,
    });
  };

  // 삭제
  delete = async (id: string) => {
    return this.prisma.user.delete({
      where: { id },
    });
  };

  // 태그로 검색 (PostgreSQL 배열 기능)
  findByTag = async (tag: string) => {
    return this.prisma.user.findMany({
      where: {
        tags: { has: tag },
      },
    });
  };

  // 트랜잭션: 유저 + 포스트 동시 생성
  createWithPost = async (data: {
    email: string;
    name: string;
    postTitle: string;
    postContent?: string;
  }) => {
    return this.prisma.$transaction(async (tx) => {
      // 1. 유저 생성
      const user = await tx.user.create({
        data: {
          email: data.email,
          name: data.name,
        },
      });

      // 2. 포스트 생성 (유저 생성 후)
      const post = await tx.post.create({
        data: {
          title: data.postTitle,
          content: data.postContent,
          authorId: user.id,
        },
      });

      return { user, post };
    });
  };
}
