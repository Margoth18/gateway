import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { PatientsController } from './patients.controller';
import { envVars } from 'src/config/envs.validator';

@Module({
  controllers: [PatientsController],
  imports: [
    ClientsModule.register([
      {
        name: 'NATS_CLIENT', // Nombre del cliente inyectable
        transport: Transport.NATS,
        options: {
          servers: [envVars.NATS_SERVER || 'nats://localhost:4222'],
          queue: 'gateway', // Opcional: para balanceo de carga
        },
      },
    ]),
  ],
  exports: [ClientsModule], // Exportar para uso en otros módulos si es necesario
})
export class PatientsModule {}
