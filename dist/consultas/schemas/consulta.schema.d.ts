import { HydratedDocument, Types } from 'mongoose';
export type ConsultaDocument = HydratedDocument<Consulta>;
export declare class Consulta {
    codigoAtendimento: string;
    pacienteId: Types.ObjectId;
    medicoId: Types.ObjectId;
    valorCobrado: number;
    status: string;
}
export declare const ConsultaSchema: import("mongoose").Schema<Consulta, import("mongoose").Model<Consulta, any, any, any, any, any, Consulta & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Consulta, import("mongoose").Document<unknown, {}, Consulta, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Consulta & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    codigoAtendimento?: import("mongoose").SchemaDefinitionProperty<string, Consulta, import("mongoose").Document<unknown, {}, Consulta, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Consulta & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    pacienteId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Consulta, import("mongoose").Document<unknown, {}, Consulta, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Consulta & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    medicoId?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Consulta, import("mongoose").Document<unknown, {}, Consulta, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Consulta & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    valorCobrado?: import("mongoose").SchemaDefinitionProperty<number, Consulta, import("mongoose").Document<unknown, {}, Consulta, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Consulta & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<string, Consulta, import("mongoose").Document<unknown, {}, Consulta, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Consulta & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Consulta>;
