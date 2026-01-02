import { Body, Controller, Get, Inject, Param, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { CreateMedicalRecordDto } from './dtos/medical-records.create.dto';

@Controller('medical-records')
export class MedicalRecordsController {
  constructor(
    @Inject('NATS_CLIENT')
    private readonly natsClient: ClientProxy,
  ) {}

  @Post()
  create(@Body() createMedicalRecordDto: CreateMedicalRecordDto) {
    return this.natsClient.send({ cmd: 'medical-records.create' }, createMedicalRecordDto)
      .pipe(catchError((err) => { throw err; }));
  }

  @Get('patient/:patientId')
  findByPatient(@Param('patientId') patientId: string) {
    return this.natsClient.send({ cmd: 'medical-records.findByPatient' }, { patientId })
      .pipe(catchError((err) => { throw err; }));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.natsClient.send({ cmd: 'medical-records.findOne' }, { id })
      .pipe(catchError((err) => { throw err; }));
  }
}