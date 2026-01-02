import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { envVars } from './config/envs.validator';
import { Logger, ValidationPipe } from '@nestjs/common';
import { RpcCustomExceptionFilter } from './common/rpc-custom-exception.filter';
import { Transport } from '@nestjs/microservices';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Conectar como microservicio NATS
  app.connectMicroservice({
    transport: Transport.NATS,
    options: {
      servers: [envVars.NATS_SERVER || 'nats://localhost:4222'],
      name: 'GATEWAY_SERVICE',
    },
  });
  
  // Habilitar validaciones globales
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true
  }));

  app.useGlobalFilters(new RpcCustomExceptionFilter());

  
  await app.startAllMicroservices();
  // ========================================
  
  // LUEGO iniciar el servidor HTTP
  await app.listen(envVars.PORT, envVars.HOST);

  const logger = new Logger('Gateway');
  logger.log(` Gateway HTTP en http://${envVars.HOST}:${envVars.PORT}`);
  logger.log(` Conectado a NATS: ${envVars.NATS_SERVER}`);
}

bootstrap().catch(error => {
  console.error('Error al iniciar Gateway:', error);
  process.exit(1);
});