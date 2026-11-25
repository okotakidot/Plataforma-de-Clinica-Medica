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
import { MedicosService } from './medicos.service.js';
import { CreateMedicoDto } from './dto/create-medico.dto.js';
import { FilterMedicoDto } from './dto/filter-medico.dto.js';
let MedicosController = class MedicosController {
    medicosService;
    constructor(medicosService) {
        this.medicosService = medicosService;
    }
    async create(dto, response) {
        const medico = await this.medicosService.create(dto);
        response.location(`/medicos/${medico._id.toString()}`);
        return medico;
    }
    findAll(filters) {
        return this.medicosService.findAll(filters);
    }
    findOne(id) {
        return this.medicosService.findOne(id);
    }
};
__decorate([
    Post(),
    __param(0, Body()),
    __param(1, Res({ passthrough: true })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [CreateMedicoDto, Object]),
    __metadata("design:returntype", Promise)
], MedicosController.prototype, "create", null);
__decorate([
    Get(),
    __param(0, Query()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [FilterMedicoDto]),
    __metadata("design:returntype", void 0)
], MedicosController.prototype, "findAll", null);
__decorate([
    Get(':id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MedicosController.prototype, "findOne", null);
MedicosController = __decorate([
    Controller('medicos'),
    __metadata("design:paramtypes", [MedicosService])
], MedicosController);
export { MedicosController };
//# sourceMappingURL=medicos.controller.js.map