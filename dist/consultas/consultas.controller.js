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
import { Controller, Post, Get, Body, Query, Param, Res } from '@nestjs/common';
import { ConsultasService } from './consultas.service.js';
import { CreateConsultaDto } from './dto/create-consulta.dto.js';
import { FilterConsultaDto } from './dto/filter-consulta.dto.js';
let ConsultasController = class ConsultasController {
    consultasService;
    constructor(consultasService) {
        this.consultasService = consultasService;
    }
    async create(dto, response) {
        const consulta = await this.consultasService.create(dto);
        response.location(`/consultas/${consulta._id}`);
        return consulta;
    }
    findAll(filters) {
        return this.consultasService.findAll(filters);
    }
    findOne(id) {
        return this.consultasService.findOne(id);
    }
};
__decorate([
    Post(),
    __param(0, Body()),
    __param(1, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateConsultaDto, Object]),
    __metadata("design:returntype", Promise)
], ConsultasController.prototype, "create", null);
__decorate([
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FilterConsultaDto]),
    __metadata("design:returntype", void 0)
], ConsultasController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ConsultasController.prototype, "findOne", null);
ConsultasController = __decorate([
    Controller('consultas'),
    __metadata("design:paramtypes", [ConsultasService])
], ConsultasController);
export { ConsultasController };
//# sourceMappingURL=consultas.controller.js.map