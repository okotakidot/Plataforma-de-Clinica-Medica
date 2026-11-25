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
import { Types } from 'mongoose';
let Consulta = class Consulta {
    codigoAtendimento;
    pacienteId;
    medicoId;
    valorCobrado;
    status;
};
__decorate([
    Prop({
        required: true,
        unique: true,
        trim: true
    }),
    __metadata("design:type", String)
], Consulta.prototype, "codigoAtendimento", void 0);
__decorate([
    Prop({
        type: Types.ObjectId,
        ref: 'Paciente',
        required: true
    }),
    __metadata("design:type", Types.ObjectId)
], Consulta.prototype, "pacienteId", void 0);
__decorate([
    Prop({
        type: Types.ObjectId,
        ref: 'Medico',
        required: true
    }),
    __metadata("design:type", Types.ObjectId)
], Consulta.prototype, "medicoId", void 0);
__decorate([
    Prop({
        required: true,
        min: 0
    }),
    __metadata("design:type", Number)
], Consulta.prototype, "valorCobrado", void 0);
__decorate([
    Prop({
        enum: ['Agendada', 'Realizada', 'Cancelada'],
        default: 'Agendada'
    }),
    __metadata("design:type", String)
], Consulta.prototype, "status", void 0);
Consulta = __decorate([
    Schema()
], Consulta);
export { Consulta };
export const ConsultaSchema = SchemaFactory.createForClass(Consulta);
//# sourceMappingURL=consulta.schema.js.map