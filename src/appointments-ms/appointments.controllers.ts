import { Body, Controller, Get, Inject, Param, Patch, Post, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { CreateAppointmentDto } from './dtos/appointments.create.dto';
import { UpdateAppointmentDto } from './dtos/appointments.update.dto';

@Controller('appointments')
export class AppointmentsController {
  constructor(
    @Inject('NATS_CLIENT')
    private readonly natsClient: ClientProxy,
  ) {}

  @Post()
  create(@Body() createAppointmentDto: CreateAppointmentDto) {
    return this.natsClient.send({ cmd: 'appointments.create' }, createAppointmentDto)
      .pipe(catchError((err) => { throw err; }));
  }

  @Get()
  findAll(
    @Query('patientId') patientId?: string,
    @Query('doctorId') doctorId?: string,
    @Query('date') date?: string,
    @Query('status') status?: string,
  ) {
    const filter: any = {};
    if (patientId) filter.patientId = patientId;
    if (doctorId) filter.doctorId = doctorId;
    if (date) filter.date = date;
    if (status) filter.status = status;
    
    return this.natsClient.send({ cmd: 'appointments.findAll' }, filter)
      .pipe(catchError((err) => { throw err; }));
  }

  @Get('patient/:patientId')
  findByPatient(@Param('patientId') patientId: string) {
    return this.natsClient.send({ cmd: 'appointments.findByPatient' }, { patientId })
      .pipe(catchError((err) => { throw err; }));
  }

  @Get('date/:date')
  findByDate(@Param('date') date: string) {
    return this.natsClient.send({ cmd: 'appointments.findByDate' }, { date })
      .pipe(catchError((err) => { throw err; }));
  }

  @Patch(':id/cancel')
  cancel(@Param('id') id: string) {
    return this.natsClient.send({ cmd: 'appointments.cancel' }, { id })
      .pipe(catchError((err) => { throw err; }));
  }

  @Patch(':id/reschedule')
  reschedule(@Param('id') id: string, @Body() updateAppointmentDto: UpdateAppointmentDto) {
    
    const { id: _, ...data } = updateAppointmentDto;
    return this.natsClient.send({ cmd: 'appointments.reschedule' }, { id, ...data })
      .pipe(catchError((err) => { throw err; }));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.natsClient.send({ cmd: 'appointments.findOne' }, { id })
      .pipe(catchError((err) => { throw err; }));
  }
}