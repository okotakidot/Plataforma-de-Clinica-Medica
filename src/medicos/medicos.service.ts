import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  Logger
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Medico, MedicoDocument } from './schemas/medico.schema.js';
import { CreateMedicoDto } from './dto/create-medico.dto.js';
import { FilterMedicoDto } from './dto/filter-medico.dto.js';
import { UpdateMedicoDto } from './dto/update-medico.dto.js';
import { Consulta } from '../consultas/schemas/consulta.schema.js';

@Injectable()
export class MedicosService {

  private readonly logger = new Logger(MedicosService.name);

  constructor(
    @InjectModel(Medico.name)
    private medicoModel: Model<MedicoDocument>
  ) {}

  @InjectModel(Consulta.name)
  private consultaModel: Model<Consulta>;

  async remove(id: string) {
  const medico = await this.medicoModel.findById(id);

  if (!medico) {
    throw new NotFoundException('Médico não encontrado');
  }

  if (medico.protegido === true) {
    throw new BadRequestException(
      'Registro protegido do sistema não pode ser excluído',
    );
  }

  const consultaVinculada = await this.consultaModel.findOne({
    medicoId: id,
  });

  if (consultaVinculada) {
    throw new BadRequestException(
      'Médico possui histórico de atendimentos e não pode ser removido fisicamente',
    );
  }

  await this.medicoModel.findByIdAndDelete(id);

  return;
}

  async create(dto: CreateMedicoDto) {
    try {
      const medico = new this.medicoModel(dto);
      return await medico.save();
    } catch (error: unknown) {
      const err = error as {
        code?: number;
        name?: string;
        message?: string;
        stack?: string;
      };

      this.logger.error('Erro ao cadastrar médico', err.stack);

      if (err.code === 11000) {
        throw new ConflictException('CRM já cadastrado');
      }

      if (err.name === 'ValidationError') {
        throw new BadRequestException(err.message);
      }

      throw error;
    }
  }

  async findAll(filters: FilterMedicoDto) {
    const {
      especialidade,
      minValor,
      maxValor,
      page = '1',
      limit = '10',
      sort = 'nome'
    } = filters;

    if (
      minValor &&
      maxValor &&
      Number(minValor) > Number(maxValor)
    ) {
      throw new BadRequestException(
        'O valor mínimo não pode ser maior que o máximo'
      );
    }

    const query: any = {};

    if (especialidade) {
      query.especialidade = especialidade;
    }

    if (minValor || maxValor) {
      query.valorConsulta = {};

      if (minValor) {
        query.valorConsulta.$gte = Number(minValor);
      }

      if (maxValor) {
        query.valorConsulta.$lte = Number(maxValor);
      }
    }

    const pageNumber = Math.max(1, Number.parseInt(page, 10) || 1);
    const limitNumber = Math.min(
      100,
      Math.max(1, Number.parseInt(limit, 10) || 10),
    );
    const allowedSortFields = ['nome', 'crm', 'especialidade', 'valorConsulta'];
    const sortField = allowedSortFields.includes(sort) ? sort : 'nome';

    return this.medicoModel
      .find(query)
      .select('-__v')
      .sort(sortField)
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber)
      .exec();
  }

async update(id: string, dto: UpdateMedicoDto) {
  if (
    dto.valorConsulta !== undefined &&
    dto.valorConsulta < 50
  ) {
    this.logger.warn(
      'Atenção: Valor de consulta abaixo do piso da clínica.',
    );
  }

  const medico = await this.medicoModel.findByIdAndUpdate(
    id,
    { $set: dto },
    {
      new: true,
      runValidators: true,
    },
  ).select('-__v').exec();

  if (!medico) {
    throw new NotFoundException('Médico não encontrado');
  }

  return medico;
}

  async findOne(id: string) {
    if (!Types.ObjectId.isValid(id)) {
  throw new BadRequestException('ID inválido');
}

    const medico = await this.medicoModel
      .findById(id)
      .select('-__v')
      .exec();

    if (!medico) {
      throw new NotFoundException('Médico não encontrado');
    }

    return medico;
  }
}