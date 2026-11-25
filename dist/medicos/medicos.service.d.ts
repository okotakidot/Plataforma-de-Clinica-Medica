import { Model, Types } from 'mongoose';
import { Medico, MedicoDocument } from './schemas/medico.schema.js';
import { CreateMedicoDto } from './dto/create-medico.dto.js';
import { FilterMedicoDto } from './dto/filter-medico.dto.js';
export declare class MedicosService {
    private medicoModel;
    private readonly logger;
    constructor(medicoModel: Model<MedicoDocument>);
    create(dto: CreateMedicoDto): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Medico, {}, import("mongoose").DefaultSchemaOptions> & Medico & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Medico, {}, import("mongoose").DefaultSchemaOptions> & Medico & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
    findAll(filters: FilterMedicoDto): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Medico, {}, import("mongoose").DefaultSchemaOptions> & Medico & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Medico, {}, import("mongoose").DefaultSchemaOptions> & Medico & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: Types.ObjectId;
    }>)[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, Medico, {}, import("mongoose").DefaultSchemaOptions> & Medico & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, Medico, {}, import("mongoose").DefaultSchemaOptions> & Medico & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: Types.ObjectId;
    }>>;
}
