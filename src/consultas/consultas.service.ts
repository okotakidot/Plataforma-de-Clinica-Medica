import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  Logger
} from '@nestjs/common';

import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { Consulta, ConsultaDocument } from './schemas/consulta.schema.js';
import { Paciente } from '../pacientes/schemas/paciente.schema.js';
import { Medico } from '../medicos/schemas/medico.schema.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { FilterConsultaDto } from './dto/filter-consulta.dto.js';
import { UpdateConsultaDto } from './dto/update-consulta.dto.js';
import { FinalizarConsultaDto } from './dto/finalizar-consulta.dto.js';

@Injectable()
export class ConsultasService {

  private readonly logger = new Logger(ConsultasService.name);

  constructor(
    @InjectModel(Consulta.name)
    private consultaModel: Model<ConsultaDocument>,
    @InjectModel(Paciente.name)
    private pacienteModel: Model<Paciente>,
    @InjectModel(Medico.name)
    private medicoModel: Model<Medico>,
  ) {}

  async update(id: string, dto: UpdateConsultaDto) {
  try {
    const consulta = await this.consultaModel.findByIdAndUpdate(
      id,
      { $set: dto },
      {
        new: true,
        runValidators: true,
      },
    ).select('-__v').exec();

    if (!consulta) {
      throw new NotFoundException('Consulta não encontrada');
    }

    return consulta;
  } catch (error: unknown) {
    const err = error as { name?: string; message?: string };

    if (err.name === 'ValidationError') {
      throw new BadRequestException(err.message);
    }

    throw error;
  }
}

  async remove(id: string) {
  const consulta = await this.consultaModel.findById(id);

  if (!consulta) {
    throw new NotFoundException('Consulta não encontrada');
  }

  if (consulta.status !== 'Cancelada') {
    throw new BadRequestException(
      'Apenas consultas canceladas podem ser excluídas. Utilize a rota de cancelamento primeiro.',
    );
  }

  await this.consultaModel.findByIdAndDelete(id);

  return;
}

  async create(dto: CreateConsultaDto) {
    try {
      const [paciente, medico] = await Promise.all([
        this.pacienteModel.exists({ _id: dto.pacienteId }),
        this.medicoModel.exists({ _id: dto.medicoId }),
      ]);

      if (!paciente) {
        throw new NotFoundException('Paciente não encontrado');
      }

      if (!medico) {
        throw new NotFoundException('Médico não encontrado');
      }

      const consulta = new this.consultaModel(dto);
      return await consulta.save();
    } catch (error: unknown) {
      const err = error as {
        code?: number;
        name?: string;
        message?: string;
        stack?: string;
      };

      this.logger.error('Erro ao cadastrar consulta', err.stack);

      if (err.code === 11000) {
        throw new ConflictException('Código de atendimento já cadastrado');
      }

      if (err.name === 'ValidationError') {
        throw new BadRequestException(err.message);
      }

      throw error;
    }
  }

  async finalizar(id: string, dto: FinalizarConsultaDto) {
  const consulta = await this.consultaModel.findById(id);

  if (!consulta) {
    throw new NotFoundException('Consulta não encontrada');
  }

  if (consulta.status !== 'Agendada') {
    throw new BadRequestException(
      'Apenas consultas agendadas podem ser finalizadas',
    );
  }

  const consultaAtualizada = await this.consultaModel.findByIdAndUpdate(
    id,
    {
      $set: {
        status: 'Realizada',
        observacoesMedicas: dto.observacoesMedicas,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  ).select('-__v').exec();

  await this.pacienteModel.findByIdAndUpdate(
    consulta.pacienteId,
    {
      $inc: {
        totalConsultasRealizadas: 1,
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  return consultaAtualizada;
}

  async findAll(filters: FilterConsultaDto) {
    const {
      status,
      minValor,
      maxValor,
      page = '1',
      limit = '10',
      sort = 'codigoAtendimento',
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

    const query: Record<string, unknown> = {};

    if (status) {
      query.status = status;
    }

    if (minValor || maxValor) {
      const valorCobrado: Record<string, number> = {};

      if (minValor) {
        valorCobrado.$gte = Number.parseFloat(minValor);
      }

      if (maxValor) {
        valorCobrado.$lte = Number.parseFloat(maxValor);
      }

      query.valorCobrado = valorCobrado;
    }

    const pageNumber = Math.max(1, Number.parseInt(page, 10) || 1);
    const limitNumber = Math.min(
      100,
      Math.max(1, Number.parseInt(limit, 10) || 10),
    );
    const allowedSortFields = [
      'codigoAtendimento',
      'pacienteId',
      'medicoId',
      'valorCobrado',
      'status',
    ];
    const sortField = allowedSortFields.includes(sort)
      ? sort
      : 'codigoAtendimento';

    return this.consultaModel
      .find(query)
      .select('-__v')
      .populate('pacienteId', '-__v')
      .populate('medicoId', '-__v')
      .sort(sortField)
      .skip((pageNumber - 1) * limitNumber)
      .limit(limitNumber)
      .exec();
  }

  async findOne(id: string) {
    const consulta = await this.consultaModel
      .findById(id)
      .select('-__v')
      .populate('pacienteId', '-__v')
      .populate('medicoId', '-__v')
      .exec();

    if (!consulta) {
      throw new NotFoundException('Consulta não encontrada');
    }

    return consulta;
  }
}