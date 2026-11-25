var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Consulta, ConsultaSchema } from './schemas/consulta.schema.js';
import { Paciente, PacienteSchema } from '../pacientes/schemas/paciente.schema.js';
import { Medico, MedicoSchema } from '../medicos/schemas/medico.schema.js';
import { ConsultasController } from './consultas.controller.js';
import { ConsultasService } from './consultas.service.js';
let ConsultasModule = class ConsultasModule {
};
ConsultasModule = __decorate([
    Module({
        imports: [
            MongooseModule.forFeature([
                {
                    name: Consulta.name,
                    schema: ConsultaSchema
                },
                {
                    name: Paciente.name,
                    schema: PacienteSchema
                },
                {
                    name: Medico.name,
                    schema: MedicoSchema
                }
            ])
        ],
        controllers: [ConsultasController],
        providers: [ConsultasService]
    })
], ConsultasModule);
export { ConsultasModule };
//# sourceMappingURL=consultas.module.js.map