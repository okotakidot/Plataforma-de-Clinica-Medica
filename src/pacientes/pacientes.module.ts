import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Paciente, PacienteSchema } from './schemas/paciente.schema.js';
import { PacientesController } from './pacientes.controller.js';
import { PacientesService } from './pacientes.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Paciente.name,
        schema: PacienteSchema,
      },
    ]),
  ],
  controllers: [PacientesController],
  providers: [PacientesService],
})
export class PacientesModule {}