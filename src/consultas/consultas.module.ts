import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Consulta, ConsultaSchema } from './schemas/consulta.schema.js';
import { Paciente, PacienteSchema } from '../pacientes/schemas/paciente.schema.js';
import { Medico, MedicoSchema } from '../medicos/schemas/medico.schema.js';

import { ConsultasController } from './consultas.controller.js';
import { ConsultasService } from './consultas.service.js';

@Module({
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
export class ConsultasModule {}