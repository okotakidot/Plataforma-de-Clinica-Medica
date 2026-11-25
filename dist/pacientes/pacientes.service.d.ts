import { Model, Types } from 'mongoose';
import { Paciente, PacienteDocument } from './schemas/paciente.schema.js';
import { CreatePacienteDto } from './dto/create-paciente.dto.js';
import { FilterPacienteDto } from './dto/filter-paciente.dto.js';
export declare class PacientesService {
    private pacienteModel;
    private readonly logger;
    constructor(pacienteModel: Model<PacienteDocument>);
    create(dto: CreatePacienteDto): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Paciente, {}, import("mongoose").DefaultSchemaOptions> & Paciente & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Paciente, {}, import("mongoose").DefaultSchemaOptions> & Paciente & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
    findAll(filters: FilterPacienteDto): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Paciente, {}, import("mongoose").DefaultSchemaOptions> & Paciente & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Paciente, {}, import("mongoose").DefaultSchemaOptions> & Paciente & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: Types.ObjectId;
    }>)[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Paciente, {}, import("mongoose").DefaultSchemaOptions> & Paciente & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Paciente, {}, import("mongoose").DefaultSchemaOptions> & Paciente & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
}
