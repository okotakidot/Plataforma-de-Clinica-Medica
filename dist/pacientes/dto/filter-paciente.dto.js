var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsOptional, IsString, IsNumberString, IsIn } from 'class-validator';
export class FilterPacienteDto {
    nome;
    convenio;
    page;
    limit;
    sort;
}
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], FilterPacienteDto.prototype, "nome", void 0);
__decorate([
    IsOptional(),
    IsIn(['Particular', 'Unimed', 'Bradesco', 'SUS']),
    __metadata("design:type", String)
], FilterPacienteDto.prototype, "convenio", void 0);
__decorate([
    IsOptional(),
    IsNumberString(),
    __metadata("design:type", String)
], FilterPacienteDto.prototype, "page", void 0);
__decorate([
    IsOptional(),
    IsNumberString(),
    __metadata("design:type", String)
], FilterPacienteDto.prototype, "limit", void 0);
__decorate([
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], FilterPacienteDto.prototype, "sort", void 0);
//# sourceMappingURL=filter-paciente.dto.js.map