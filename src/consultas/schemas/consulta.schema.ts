import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

export type ConsultaDocument = HydratedDocument<Consulta>;

@Schema()
export class Consulta {

  @Prop({
    required: true,
    unique: true,
    trim: true
  })
  codigoAtendimento: string;

  @Prop({
    type: Types.ObjectId,
    ref: 'Paciente',
    required: true
  })
  pacienteId: Types.ObjectId;

  @Prop({
    type: Types.ObjectId,
    ref: 'Medico',
    required: true
  })
  medicoId: Types.ObjectId;

  @Prop({
    required: true,
    min: 0
  })
  valorCobrado: number;

  @Prop({
    enum: ['Agendada', 'Realizada', 'Cancelada'],
    default: 'Agendada'
  })
  status: string;

  @Prop({ 
    trim: true
   })
  observacoesMedicas: string;

  @Prop({ 
    type: Date,
     default: null 
    })
  deletedAt: Date;
}

export const ConsultaSchema = SchemaFactory.createForClass(Consulta);