"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriaService = void 0;
const common_1 = require("@nestjs/common");
const categoria_entity_1 = require("./categoria.entity");
const produto_entity_1 = require("../produto/produto.entity");
let CategoriaService = class CategoriaService {
    async findAll() {
        let categorias = await categoria_entity_1.Categoria.find();
        return categorias;
    }
    async findOne(_id) {
        return categoria_entity_1.Categoria.findOne({
            where: { categoriaID: _id }
        });
    }
    async findAllByName() {
        return categoria_entity_1.Categoria.find({ order: { nome: 'ASC' } });
    }
    async possuiProdutos(id) {
        return (await produto_entity_1.Produto.countBy({ FK_categoriaID: id })) > 0;
    }
    async create(dados) {
        const categoria = categoria_entity_1.Categoria.create({ ...dados });
        return categoria.save();
    }
    async update(id, dados) {
        const categoria = await this.findOne(id);
        if (!categoria)
            return null;
        Object.assign(categoria, { ...dados });
        return categoria.save();
    }
    async remove(id) {
        const categoria = await this.findOne(id);
        if (!categoria)
            return false;
        if (await this.possuiProdutos(id)) {
            throw new common_1.ConflictException('A categoria possui produtos cadastrados. Transfira ou exclua os produtos antes.');
        }
        await categoria.remove();
        return true;
    }
};
exports.CategoriaService = CategoriaService;
exports.CategoriaService = CategoriaService = __decorate([
    (0, common_1.Injectable)()
], CategoriaService);
//# sourceMappingURL=categoria.service.js.map