import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { Medico, MedicoSchema } from './schemas/medico.schema.js';
import { MedicosController } from './medicos.controller.js';
import { MedicosService } from './medicos.service.js';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Medico.name,
        schema: MedicoSchema
      }
    ])
  ],

  controllers: [MedicosController],

  providers: [MedicosService]
})
export class MedicosModule {}