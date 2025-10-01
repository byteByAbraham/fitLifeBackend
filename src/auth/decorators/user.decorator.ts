import { createParamDecorator, ExecutionContext } from '@nestjs/common';

interface JwtPayload {
  sub: number;
  email: string;
}

export const User = createParamDecorator(
  (data: keyof JwtPayload | undefined, ctx: ExecutionContext): any => {
    const request = ctx.switchToHttp().getRequest<{ user?: JwtPayload }>();
    return data ? request.user?.[data] : request.user;
  },
);
