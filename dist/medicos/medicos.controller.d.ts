import type { Response } from 'express';
import { MedicosService } from './medicos.service.js';
import { CreateMedicoDto } from './dto/create-medico.dto.js';
import { FilterMedicoDto } from './dto/filter-medico.dto.js';
export declare class MedicosController {
    private readonly medicosService;
    constructor(medicosService: MedicosService);
    create(dto: CreateMedicoDto, response: Response): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/medico.schema.js").Medico, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/medico.schema.js").Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/medico.schema.js").Medico, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/medico.schema.js").Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    findAll(filters: FilterMedicoDto): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/medico.schema.js").Medico, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/medico.schema.js").Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/medico.schema.js").Medico, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/medico.schema.js").Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/medico.schema.js").Medico, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/medico.schema.js").Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/medico.schema.js").Medico, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/medico.schema.js").Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
}
