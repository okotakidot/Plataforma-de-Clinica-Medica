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
var PacientesService_1;
import { Injectable, NotFoundException, ConflictException, BadRequestException, Logger, } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Paciente } from './schemas/paciente.schema.js';
let PacientesService = PacientesService_1 = class PacientesService {
    pacienteModel;
    logger = new Logger(PacientesService_1.name);
    constructor(pacienteModel) {
        this.pacienteModel = pacienteModel;
    }
    async create(dto) {
        try {
            const paciente = new this.pacienteModel(dto);
            return await paciente.save();
        }
        catch (error) {
            const err = error;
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
    async findAll(filters) {
        const { nome, convenio, page = '1', limit = '10', sort = 'nome', } = filters;
        const query = {};
        if (convenio) {
            query.convenio = convenio;
        }
        if (nome) {
            query.nome = { $regex: nome, $options: 'i' };
        }
        const pageNumber = Math.max(1, Number.parseInt(page, 10) || 1);
        const limitNumber = Math.min(100, Math.max(1, Number.parseInt(limit, 10) || 10));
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
    async findOne(id) {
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
};
PacientesService = PacientesService_1 = __decorate([
    Injectable(),
    __param(0, InjectModel(Paciente.name)),
    __metadata("design:paramtypes", [Model])
], PacientesService);
export { PacientesService };
//# sourceMappingURL=pacientes.service.js.map