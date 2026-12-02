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
exports.CreateProdutoDto = void 0;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
class CreateProdutoDto {
    nome;
    preco;
    estoque;
    categoriaID;
}
exports.CreateProdutoDto = CreateProdutoDto;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)({ message: 'O campo nome é obrigatório' }),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateProdutoDto.prototype, "nome", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => value === '' ? undefined : Number(value)),
    (0, class_validator_1.IsNumber)({ maxDecimalPlaces: 2 }, { message: 'Informe um preço válido com até duas casas decimais' }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(99999999.99),
    __metadata("design:type", Number)
], CreateProdutoDto.prototype, "preco", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => value === '' ? undefined : Number(value)),
    (0, class_validator_1.IsInt)({ message: 'O estoque deve ser um número inteiro' }),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(2147483647),
    __metadata("design:type", Number)
], CreateProdutoDto.prototype, "estoque", void 0);
__decorate([
    (0, class_transformer_1.Transform)(({ value }) => value === '' ? undefined : Number(value)),
    (0, class_validator_1.IsInt)({ message: 'Selecione uma categoria cadastrada' }),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreateProdutoDto.prototype, "categoriaID", void 0);
//# sourceMappingURL=create-produto.dto.js.map