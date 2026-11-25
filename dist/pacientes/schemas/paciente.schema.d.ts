import { HydratedDocument } from 'mongoose';
export type PacienteDocument = HydratedDocument<Paciente>;
export declare class Paciente {
    cpf: string;
    nome: string;
    idade: number;
    convenio: string;
    ativo: boolean;
}
export declare const PacienteSchema: import("mongoose").Schema<Paciente, import("mongoose").Model<Paciente, any, any, any, any, any, Paciente & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Paciente, import("mongoose").Document<unknown, {}, Paciente, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Paciente & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, {
    cpf?: import("mongoose").SchemaDefinitionProperty<string, Paciente, import("mongoose").Document<unknown, {}, Paciente, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    nome?: import("mongoose").SchemaDefinitionProperty<string, Paciente, import("mongoose").Document<unknown, {}, Paciente, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    idade?: import("mongoose").SchemaDefinitionProperty<number, Paciente, import("mongoose").Document<unknown, {}, Paciente, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    convenio?: import("mongoose").SchemaDefinitionProperty<string, Paciente, import("mongoose").Document<unknown, {}, Paciente, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    ativo?: import("mongoose").SchemaDefinitionProperty<boolean, Paciente, import("mongoose").Document<unknown, {}, Paciente, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Paciente & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & import("mongoose").HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Paciente>;
