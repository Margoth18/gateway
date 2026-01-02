import { PartialType } from "@nestjs/mapped-types";
import { IsString, IsUUID} from "class-validator";

import { CreateAppointmentDto } from "./appointments.create.dto"; 

export class UpdateAppointmentDto extends PartialType(CreateAppointmentDto) {
    @IsString()
    @IsUUID('4', { message: 'El ID debe ser un UUID válido' })
    id: string;
}