import { applyDecorators } from '@nestjs/common';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

export function HealthApi() {
  return applyDecorators(ApiTags('Health'));
}

export function HealthCheckApi() {
  return applyDecorators(
    ApiOperation({
      summary: '애플리케이션 상태 조회',
    }),
    ApiOkResponse({
      description: '애플리케이션이 정상적으로 실행 중입니다.',
      schema: {
        example: {
          status: 'ok',
        },
      },
    }),
  );
}
