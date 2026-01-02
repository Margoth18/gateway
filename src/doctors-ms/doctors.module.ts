import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DoctorsController } from './doctors.controller';
import { envVars } from 'src/config/envs.validator';

@Module({
  controllers: [DoctorsController],
  imports: [
    ClientsModule.register([
      {
        name: 'NATS_CLIENT', // Mismo nombre para consistencia
        transport: Transport.NATS,
        options: {
          servers: [envVars.NATS_SERVER || 'nats://localhost:4222'],
          queue: 'gateway',
        },
      },
    ]),
  ],
  exports: [ClientsModule],
})
export class DoctorsModule {}
