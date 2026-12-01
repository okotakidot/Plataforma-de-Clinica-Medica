import { Injectable } from '@nestjs/common';
import { Consulta } from './consultas/schemas/consulta.schema.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ConsultaSchema } from './consultas/schemas/consulta.schema.js';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  @InjectModel(Consulta.name)
private consultaModel: Model<Consulta>;
}


