import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { MedicalRecordsController } from './medical-records.controller';
import { envVars } from 'src/config/envs.validator';

@Module({
  controllers: [MedicalRecordsController],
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
export class MedicalRecordsModule {}