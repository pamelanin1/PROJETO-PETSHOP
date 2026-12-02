"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateServicoDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CreateServicoDto {
    tipo;
    valor;
    descricao;
}
exports.CreateServicoDto = CreateServicoDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'O campo tipo é obrigatório' }),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateServicoDto.prototype, "tipo", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => value === '' ? undefined : Number(value)),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }, { message: 'Informe um valor válido com até duas casas decimais' }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(99999999.99),
    __metadata("design:type", Number)
], CreateServicoDto.prototype, "valor", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'O campo descrição é obrigatório' }),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", String)
], CreateServicoDto.prototype, "descricao", void 0);
//# sourceMappingURL=create-servico.dto.js.map