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
var MedicosService_1;
import { Injectable, NotFoundException, ConflictException, BadRequestException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Medico } from './schemas/medico.schema.js';
let MedicosService = MedicosService_1 = class MedicosService {
    medicoModel;
    logger = new Logger(MedicosService_1.name);
    constructor(medicoModel) {
        this.medicoModel = medicoModel;
    }
    async create(dto) {
        try {
            const medico = new this.medicoModel(dto);
            return await medico.save();
        }
        catch (error) {
            const err = error;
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
    async findAll(filters) {
        const { especialidade, minValor, maxValor, page = '1', limit = '10', sort = 'nome' } = filters;
        if (minValor &&
            maxValor &&
            Number(minValor) > Number(maxValor)) {
            throw new BadRequestException('O valor mínimo não pode ser maior que o máximo');
        }
        const query = {};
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
        const limitNumber = Math.min(100, Math.max(1, Number.parseInt(limit, 10) || 10));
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
    async findOne(id) {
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
};
MedicosService = MedicosService_1 = __decorate([
    Injectable(),
    __param(0, InjectModel(Medico.name)),
    __metadata("design:paramtypes", [Model])
], MedicosService);
export { MedicosService };
//# sourceMappingURL=medicos.service.js.map