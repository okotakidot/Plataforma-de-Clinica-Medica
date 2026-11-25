import type { Response } from 'express';
import { PacientesService } from './pacientes.service.js';
import { CreatePacienteDto } from './dto/create-paciente.dto.js';
import { FilterPacienteDto } from './dto/filter-paciente.dto.js';
export declare class PacientesController {
    private readonly pacientesService;
    constructor(pacientesService: PacientesService);
    create(dto: CreatePacienteDto, response: Response): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/paciente.schema.js").Paciente, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/paciente.schema.js").Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/paciente.schema.js").Paciente, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/paciente.schema.js").Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    findAll(filters: FilterPacienteDto): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/paciente.schema.js").Paciente, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/paciente.schema.js").Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/paciente.schema.js").Paciente, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/paciente.schema.js").Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/paciente.schema.js").Paciente, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/paciente.schema.js").Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/paciente.schema.js").Paciente, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/paciente.schema.js").Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
}
