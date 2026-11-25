import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  Logger,
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import { Paciente, PacienteDocument } from './schemas/paciente.schema.js';
import { CreatePacienteDto } from './dto/create-paciente.dto.js';
import { FilterPacienteDto } from './dto/filter-paciente.dto.js';

@Injectable()
export class PacientesService {
  private readonly logger = new Logger(PacientesService.name);

  constructor(
    @InjectModel(Paciente.name)
    private pacienteModel: Model<PacienteDocument>,
  ) {}

  async create(dto: CreatePacienteDto) {
    try {
      const paciente = new this.pacienteModel(dto);
      return await paciente.save();
    } catch (error: unknown) {
      const err = error as {
        code?: number;
        name?: string;
        message?: string;
        stack?: string;
      };

      this.logger.error('Erro ao cadastrar paciente', err.stack);

      if (err.code === 11000) {
        throw new ConflictException('CPF já cadastrado');
      }

      if (err.name === 'ValidationError') {
        throw new BadRequestException(err.message);
      }

      throw error;
    }
  }

  async findAll(filters: FilterPacienteDto) {
    const {
      nome,
      convenio,
      page = '1',
      limit = '10',
      sort = 'nome',
    } = filters;

    const query: any = {};

    if (convenio) {
      query.convenio = convenio;
    }

    if (nome) {
      query.nome = { $regex: nome, $options: 'i' };
    }

    const pageNumber = Math.max(1, Number.parseInt(page, 10) || 1);
    const limitNumber = Math.min(
      100,
      Math.max(1, Number.parseInt(limit, 10) || 10),
    );
    const allowedSortFields = ['nome', 'idade', 'cpf', 'convenio', 'ativo'];
    const sortField = allowedSortFields.includes(sort) ? sort : 'nome';

    return this.pacienteModel
      .find(query)
      .select('-__v')
      .sort(sortField)
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber)
      .exec();
  }

  async findOne(id: string) {
        if (!Types.ObjectId.isValid(id)) {
      throw new BadRequestException('ID inválido');
    }
    
    const paciente = await this.pacienteModel
      .findById(id)
      .select('-__v')
      .exec();

    if (!paciente) {
      throw new NotFoundException('Paciente não encontrado');
    }

    return paciente;
  }
}