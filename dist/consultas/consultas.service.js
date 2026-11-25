var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var ConsultasService_1;
import { Injectable, NotFoundException, ConflictException, BadRequestException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Consulta } from './schemas/consulta.schema.js';
import { Paciente } from '../pacientes/schemas/paciente.schema.js';
import { Medico } from '../medicos/schemas/medico.schema.js';
let ConsultasService = ConsultasService_1 = class ConsultasService {
    consultaModel;
    pacienteModel;
    medicoModel;
    logger = new Logger(ConsultasService_1.name);
    constructor(consultaModel, pacienteModel, medicoModel) {
        this.consultaModel = consultaModel;
        this.pacienteModel = pacienteModel;
        this.medicoModel = medicoModel;
    }
    async create(dto) {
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
        }
        catch (error) {
            const err = error;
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
    async findAll(filters) {
        const { status, minValor, maxValor, page = '1', limit = '10', sort = 'codigoAtendimento', } = filters;
        if (minValor &&
            maxValor &&
            Number(minValor) > Number(maxValor)) {
            throw new BadRequestException('O valor mínimo não pode ser maior que o máximo');
        }
        const query = {};
        if (status) {
            query.status = status;
        }
        if (minValor || maxValor) {
            const valorCobrado = {};
            if (minValor) {
                valorCobrado.$gte = Number.parseFloat(minValor);
            }
            if (maxValor) {
                valorCobrado.$lte = Number.parseFloat(maxValor);
            }
            query.valorCobrado = valorCobrado;
        }
        const pageNumber = Math.max(1, Number.parseInt(page, 10) || 1);
        const limitNumber = Math.min(100, Math.max(1, Number.parseInt(limit, 10) || 10));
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
    async findOne(id) {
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
};
ConsultasService = ConsultasService_1 = __decorate([
    Injectable(),
    __param(0, InjectModel(Consulta.name)),
    __param(1, InjectModel(Paciente.name)),
    __param(2, InjectModel(Medico.name)),
    __metadata("design:paramtypes", [Model,
        Model,
        Model])
], ConsultasService);
export { ConsultasService };
//# sourceMappingURL=consultas.service.js.map