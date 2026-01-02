import { Body, Controller, Delete, Get, Inject, Param, Patch, Post, Query } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { catchError } from 'rxjs';
import { CreatePatientDto }  from './dtos/patients.create.dto';
import { UpdatePatientDto } from './dtos/patients.update.dto'; 

@Controller('patients')
export class PatientsController {
  constructor(
    @Inject('NATS_CLIENT')
    private readonly natsClient: ClientProxy,
  ) {}

  @Post()
  create(@Body() createPatientDto: CreatePatientDto) {
    return this.natsClient.send({ cmd: 'patients.create' }, createPatientDto)
      .pipe(catchError((err) => { throw err; }));
  }

  @Get()
  findAll(@Query('active') active?: string) {
    const filter = active !== undefined ? { active: active === 'true' } : {};
    return this.natsClient.send({ cmd: 'patients.findAll' }, filter)
      .pipe(catchError((err) => { throw err; }));
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.natsClient.send({ cmd: 'patients.findOne' }, { id })
      .pipe(catchError((err) => { throw err; }));
  }

   @Patch(':id')
  update(@Param('id') id: string, @Body() updatePatientDto: UpdatePatientDto) {
    
    const { id: dtoId, ...dataWithoutId } = updatePatientDto as any;
    return this.natsClient.send({ cmd: 'patients.update' }, { id, ...dataWithoutId })
      .pipe(catchError((err) => { throw err; }));
  }

  @Delete(':id')
  deactivate(@Param('id') id: string) {
    return this.natsClient.send({ cmd: 'patients.deactivate' }, { id })
      .pipe(catchError((err) => { throw err; }));
  }
}
