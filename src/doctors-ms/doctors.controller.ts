import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { CreateDoctorDto } from './dtos/doctors.create.dto';
import { UpdateDoctorDto } from './dtos/doctors.update.dto'; 

@Controller('doctors')
export class DoctorsController {
  constructor(
    @Inject('NATS_CLIENT')
    private readonly natsClient: ClientProxy,
  ) {}

  @Post()
  create(@Body() createDoctorDto: CreateDoctorDto) {
    return this.natsClient.send({ cmd: 'doctors.create' }, createDoctorDto)
      .pipe(catchError((err) => { throw err; }));
  }

  @Get()
  findAll(@Query('specialty') specialty?: string, @Query('active') active?: string) {
    const filter: any = {};
    if (specialty) filter.specialty = specialty;
    if (active !== undefined) filter.active = active === 'true';
    
    return this.natsClient.send({ cmd: 'doctors.findAll' }, filter)
      .pipe(catchError((err) => { throw err; }));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.natsClient.send({ cmd: 'doctors.findOne' }, { id })
      .pipe(catchError((err) => { throw err; }));
  }

   @Patch(':id')
  update(@Param('id') id: string, @Body() updateDoctorDto: UpdateDoctorDto) {
    
    const { id: _, ...data } = updateDoctorDto;
    return this.natsClient.send({ cmd: 'doctors.update' }, { id, ...data })
      .pipe(catchError((err) => { throw err; }));
  }
  @Delete(':id')
  deactivate(@Param('id') id: string) {
    return this.natsClient.send({ cmd: 'doctors.deactivate' }, { id })
      .pipe(catchError((err) => { throw err; }));
  }
}
