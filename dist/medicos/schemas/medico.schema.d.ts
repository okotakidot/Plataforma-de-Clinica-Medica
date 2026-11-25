import { HydratedDocument } from 'mongoose';
export type MedicoDocument = HydratedDocument<Medico>;
export declare class Medico {
    crm: string;
    nome: string;
    especialidade: string;
    valorConsulta: number;
}
export declare const MedicoSchema: import("mongoose").Schema<Medico, import("mongoose").Model<Medico, any, any, any, any, any, Medico & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Medico, import("mongoose").Document<unknown, {}, Medico, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Medico & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    crm?: import("mongoose").SchemaDefinitionProperty<string, Medico, import("mongoose").Document<unknown, {}, Medico, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    nome?: import("mongoose").SchemaDefinitionProperty<string, Medico, import("mongoose").Document<unknown, {}, Medico, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    especialidade?: import("mongoose").SchemaDefinitionProperty<string, Medico, import("mongoose").Document<unknown, {}, Medico, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    valorConsulta?: import("mongoose").SchemaDefinitionProperty<number, Medico, import("mongoose").Document<unknown, {}, Medico, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Medico & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Medico>;
