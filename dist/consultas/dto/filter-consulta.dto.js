var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsNumberString, IsIn, IsString } from 'class-validator';
export class FilterConsultaDto {
    status;
    minValor;
    maxValor;
    page;
    limit;
    sort;
}
__decorate([
    IsOptional(),
    IsIn(['Agendada', 'Realizada', 'Cancelada']),
    __metadata("design:type", String)
], FilterConsultaDto.prototype, "status", void 0);
__decorate([
    IsOptional(),
    IsNumberString(),
    __metadata("design:type", String)
], FilterConsultaDto.prototype, "minValor", void 0);
__decorate([
    IsOptional(),
    IsNumberString(),
    __metadata("design:type", String)
], FilterConsultaDto.prototype, "maxValor", void 0);
__decorate([
    IsOptional(),
    IsNumberString(),
    __metadata("design:type", String)
], FilterConsultaDto.prototype, "page", void 0);
__decorate([
    IsOptional(),
    IsNumberString(),
    __metadata("design:type", String)
], FilterConsultaDto.prototype, "limit", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], FilterConsultaDto.prototype, "sort", void 0);
//# sourceMappingURL=filter-consulta.dto.js.map