import { PartialType } from "@nestjs/mapped-types";
import { IsString, IsUUID } from "class-validator";

import { CreateMedicalRecordDto } from "./medical-records.create.dto";

// Opción 1: Extender de PartialType pero con restricciones
export class UpdateMedicalRecordDto extends PartialType(CreateMedicalRecordDto) {
    @IsString()
    @IsUUID('4', { message: 'El ID debe ser un UUID válido' })
    id: string;
}