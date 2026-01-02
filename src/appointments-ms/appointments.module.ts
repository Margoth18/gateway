import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { AppointmentsController } from './appointments.controllers';
import { envVars } from 'src/config/envs.validator';

@Module({
  controllers: [AppointmentsController],
  imports: [
    ClientsModule.register([
      {
        name: 'NATS_CLIENT',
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
export class AppointmentsModule {}
