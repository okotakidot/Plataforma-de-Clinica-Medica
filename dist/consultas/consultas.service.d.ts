import { Model } from 'mongoose';
import { Consulta, ConsultaDocument } from './schemas/consulta.schema.js';
import { Paciente } from '../pacientes/schemas/paciente.schema.js';
import { Medico } from '../medicos/schemas/medico.schema.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { FilterConsultaDto } from './dto/filter-consulta.dto.js';
export declare class ConsultasService {
    private consultaModel;
    private pacienteModel;
    private medicoModel;
    private readonly logger;
    constructor(consultaModel: Model<ConsultaDocument>, pacienteModel: Model<Paciente>, medicoModel: Model<Medico>);
    create(dto: CreateConsultaDto): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Consulta, {}, import("mongoose").DefaultSchemaOptions> & Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Consulta, {}, import("mongoose").DefaultSchemaOptions> & Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    findAll(filters: FilterConsultaDto): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Consulta, {}, import("mongoose").DefaultSchemaOptions> & Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Consulta, {}, import("mongoose").DefaultSchemaOptions> & Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Consulta, {}, import("mongoose").DefaultSchemaOptions> & Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Consulta, {}, import("mongoose").DefaultSchemaOptions> & Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
}
