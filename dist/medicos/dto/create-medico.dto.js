var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsString, IsNotEmpty, IsNumber, Min, IsEnum } from 'class-validator';
export class CreateMedicoDto {
    crm;
    nome;
    especialidade;
    valorConsulta;
}
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateMedicoDto.prototype, "crm", void 0);
__decorate([
    IsString(),
    IsNotEmpty(),
    __metadata("design:type", String)
], CreateMedicoDto.prototype, "nome", void 0);
__decorate([
    IsEnum([
        'Cardiologia',
        'Ortopedia',
        'Pediatria',
        'Clínica Geral'
    ]),
    __metadata("design:type", String)
], CreateMedicoDto.prototype, "especialidade", void 0);
__decorate([
    IsNumber(),
    Min(0),
    __metadata("design:type", Number)
], CreateMedicoDto.prototype, "valorConsulta", void 0);
//# sourceMappingURL=create-medico.dto.js.map