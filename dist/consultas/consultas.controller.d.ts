import type { Response } from 'express';
import { ConsultasService } from './consultas.service.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { FilterConsultaDto } from './dto/filter-consulta.dto.js';
export declare class ConsultasController {
    private readonly consultasService;
    constructor(consultasService: ConsultasService);
    create(dto: CreateConsultaDto, response: Response): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/consulta.schema.js").Consulta, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/consulta.schema.js").Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/consulta.schema.js").Consulta, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/consulta.schema.js").Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
    findAll(filters: FilterConsultaDto): Promise<(import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/consulta.schema.js").Consulta, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/consulta.schema.js").Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/consulta.schema.js").Consulta, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/consulta.schema.js").Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("mongoose").Document<unknown, {}, import("./schemas/consulta.schema.js").Consulta, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/consulta.schema.js").Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }, {}, import("mongoose").DefaultSchemaOptions> & import("mongoose").Document<unknown, {}, import("./schemas/consulta.schema.js").Consulta, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/consulta.schema.js").Consulta & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>>;
}
