import { IsString, IsNotEmpty, IsDate, IsIn, ValidateIf, IsOptional } from "class-validator";
import { Type } from "class-transformer";

export class CreateAppointmentDto {
    
    @IsString()
    @IsNotEmpty({ message: 'El ID del paciente es requerido' })
    patient_id: string;

    @IsString()
    @IsNotEmpty({ message: 'El ID del doctor es requerido' })
    doctor_id: string;

    @IsDate()
    @Type(() => Date)
    @IsNotEmpty({ message: 'La fecha de la cita es requerida' })
    date: Date;

    @IsString()
    @IsNotEmpty({ message: 'La especialidad es requerida' })
    specialty: string;

    @IsString()
    @IsOptional()
    @IsIn(['agendada', 'cancelada', 'reprogramada'], { 
        message: 'El estado debe ser: agendada, cancelada o reprogramada' 
    })
    @ValidateIf((_, value) => value !== undefined)
    status?: string;
}