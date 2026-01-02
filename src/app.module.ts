import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PatientsController } from './patients-ms/patients.controller';
import { DoctorsController } from './doctors-ms/doctors.controller';
import { AppointmentsController } from './appointments-ms/appointments.controllers';
import { MedicalRecordsController } from './medical-records-ms/medical-records.controller';
import { envVars } from './config/envs.validator';

@Module({
  controllers: [
    PatientsController,
    DoctorsController,
    AppointmentsController,
    MedicalRecordsController,
  ],
  imports: [
    ClientsModule.register([
      {
        name: 'NATS_CLIENT', // Cliente único compartido
        transport: Transport.NATS,
        options: {
          servers: [envVars.NATS_SERVER || 'nats://localhost:4222'],
        },
      },
    ]),
  ],
})
export class AppModule {}
