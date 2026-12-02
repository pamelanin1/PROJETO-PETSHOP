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
exports.ProdutoService = void 0;
const common_1 = require("@nestjs/common");
const produto_entity_1 = require("./produto.entity");
const categoria_service_1 = require("../categoria/categoria.service");
const nest_validation_view_1 = require("nest-validation-view");
let ProdutoService = class ProdutoService {
    categoriaService;
    constructor(categoriaService) {
        this.categoriaService = categoriaService;
    }
    async buscarCategoria(id) {
        const categoria = await this.categoriaService.findOne(id);
        if (!categoria) {
            throw new common_1.BadRequestException((0, nest_validation_view_1.buildValidationErrorPayload)([{
                    property: 'categoriaID',
                    constraints: { exists: 'Selecione uma categoria cadastrada.' },
                }]));
        }
        return categoria;
    }
    async findAll() {
        let produtos = await produto_entity_1.Produto.find({ relations: { categoria: true } });
        return produtos;
    }
    async findOne(_id) {
        return produto_entity_1.Produto.findOne({
            where: { id: _id },
            relations: { categoria: true }
        });
    }
    async create(dados) {
        const { categoriaID, ...campos } = dados;
        const categoria = await this.buscarCategoria(categoriaID);
        const produto = produto_entity_1.Produto.create({ ...campos, FK_categoriaID: categoriaID, categoria });
        return produto.save();
    }
    async update(id, dados) {
        const produto = await this.findOne(id);
        if (!produto)
            return null;
        const { categoriaID, ...campos } = dados;
        const categoria = await this.buscarCategoria(categoriaID);
        Object.assign(produto, { ...campos, FK_categoriaID: categoriaID, categoria });
        return produto.save();
    }
    async remove(id) {
        const produto = await this.findOne(id);
        if (!produto)
            return false;
        await produto.remove();
        return true;
    }
};
exports.ProdutoService = ProdutoService;
exports.ProdutoService = ProdutoService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [categoria_service_1.CategoriaService])
], ProdutoService);
//# sourceMappingURL=produto.service.js.map