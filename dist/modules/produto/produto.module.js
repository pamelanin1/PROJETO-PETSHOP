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
exports.ProdutoModule = void 0;
const common_1 = require("@nestjs/common");
const produto_controller_1 = require("./produto.controller");
const produto_service_1 = require("./produto.service");
const categoria_module_1 = require("../categoria/categoria.module");
const categoria_service_1 = require("../categoria/categoria.service");
let CategoriasMiddleware = class CategoriasMiddleware {
    categoriaService;
    constructor(categoriaService) {
        this.categoriaService = categoriaService;
    }
    async use(req, res, next) {
        res.locals.categorias = await this.categoriaService.findAllByName();
        next();
    }
};
CategoriasMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [categoria_service_1.CategoriaService])
], CategoriasMiddleware);
let ProdutoModule = class ProdutoModule {
    configure(consumer) {
        consumer.apply(CategoriasMiddleware).forRoutes(produto_controller_1.ProdutoController);
    }
};
exports.ProdutoModule = ProdutoModule;
exports.ProdutoModule = ProdutoModule = __decorate([
    (0, common_1.Module)({
        imports: [categoria_module_1.CategoriaModule],
        controllers: [produto_controller_1.ProdutoController],
        providers: [produto_service_1.ProdutoService],
    })
], ProdutoModule);
//# sourceMappingURL=produto.module.js.map