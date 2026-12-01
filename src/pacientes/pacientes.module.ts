import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Paciente, PacienteSchema } from './schemas/paciente.schema.js';
import { PacientesController } from './pacientes.controller.js';
import { PacientesService } from './pacientes.service.js';
import { Consulta, ConsultaSchema } from '../consultas/schemas/consulta.schema.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Paciente.name, schema: PacienteSchema },
      { name: Consulta.name, schema: ConsultaSchema }
    ]),
  ],
  controllers: [PacientesController],
  providers: [PacientesService],
})
export class PacientesModule {}