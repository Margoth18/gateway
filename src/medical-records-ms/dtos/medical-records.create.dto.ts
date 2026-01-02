import { IsString, IsNotEmpty, IsDate, MaxDate,MinLength, MaxLength,Matches} from "class-validator";
import { Type } from "class-transformer";

export class CreateMedicalRecordDto {
    
    @IsString({ message: 'El ID del doctor debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'El ID del doctor es requerido' })
    @Matches(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/, {
        message: 'El ID del doctor debe ser un UUID válido',
    })
    doctor_id: string;

    @IsString({ message: 'El ID del paciente debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'El ID del paciente es requerido' })
    @Matches(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/, {
        message: 'El ID del paciente debe ser un UUID válido',
    })
    patient_id: string;

    @IsDate({ message: 'La fecha debe ser una fecha válida' })
    @Type(() => Date)
    @IsNotEmpty({ message: 'La fecha del diagnóstico es requerida' })
    @MaxDate(new Date(), { message: 'La fecha del historial no puede ser futura' }) // Regla b
    date: Date;

    @IsString({ message: 'El diagnóstico debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'El diagnóstico es requerido' })
    @MinLength(5, { message: 'El diagnóstico debe tener al menos 5 caracteres' })
    @MaxLength(500, { message: 'El diagnóstico no puede exceder los 500 caracteres' })
    diagnosis: string;

    @IsString({ message: 'El tratamiento debe ser una cadena de texto' })
    @IsNotEmpty({ message: 'El tratamiento es requerido' })
    @MinLength(5, { message: 'El tratamiento debe tener al menos 5 caracteres' })
    @MaxLength(500, { message: 'El tratamiento no puede exceder los 500 caracteres' })
    treatment: string;
}