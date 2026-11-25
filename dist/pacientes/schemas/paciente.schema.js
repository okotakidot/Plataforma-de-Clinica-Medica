var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
let Paciente = class Paciente {
    cpf;
    nome;
    idade;
    convenio;
    ativo;
};
__decorate([
    Prop({
        required: true,
        unique: true,
        trim: true
    }),
    __metadata("design:type", String)
], Paciente.prototype, "cpf", void 0);
__decorate([
    Prop({
        required: true,
        trim: true
    }),
    __metadata("design:type", String)
], Paciente.prototype, "nome", void 0);
__decorate([
    Prop({
        required: true,
        min: 0
    }),
    __metadata("design:type", Number)
], Paciente.prototype, "idade", void 0);
__decorate([
    Prop({
        enum: ['Particular', 'Unimed', 'Bradesco', 'SUS'],
        default: 'Particular'
    }),
    __metadata("design:type", String)
], Paciente.prototype, "convenio", void 0);
__decorate([
    Prop({
        default: true
    }),
    __metadata("design:type", Boolean)
], Paciente.prototype, "ativo", void 0);
Paciente = __decorate([
    Schema()
], Paciente);
export { Paciente };
export const PacienteSchema = SchemaFactory.createForClass(Paciente);
//# sourceMappingURL=paciente.schema.js.map