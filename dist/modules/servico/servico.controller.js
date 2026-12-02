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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServicoController = void 0;
const common_1 = require("@nestjs/common");
const servico_service_1 = require("./servico.service");
const create_servico_dto_1 = require("./dtos/create-servico.dto");
const nest_validation_view_1 = require("nest-validation-view");
let ServicoController = class ServicoController {
    servicoService;
    constructor(servicoService) {
        this.servicoService = servicoService;
    }
    async getAll() {
        let servicos = await this.servicoService.findAll();
        return { listaServicos: servicos };
    }
    async formularioNovo() {
        return {};
    }
    async formularioNovoSalvar(dados) {
        await this.servicoService.create(dados);
    }
    async formularioAtualizacao(id) {
        const servico = await this.servicoService.findOne(id);
        if (!servico) {
            throw new common_1.NotFoundException('Serviço não encontrado');
        }
        return { servico };
    }
    async formularioAtualizacaoSalvar(id, dados) {
        await this.servicoService.update(id, dados);
    }
    async confirmarExclusao(id) {
        const servico = await this.servicoService.findOne(id);
        if (!servico) {
            throw new common_1.NotFoundException('Serviço não encontrado');
        }
        return { servico };
    }
    async excluir(id) {
        await this.servicoService.remove(id);
    }
};
exports.ServicoController = ServicoController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.Render)('servico/index'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServicoController.prototype, "getAll", null);
__decorate([
    (0, common_1.Get)('novo'),
    (0, common_1.Render)('servico/formulario'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], ServicoController.prototype, "formularioNovo", null);
__decorate([
    (0, common_1.Post)('novo'),
    (0, common_1.Redirect)('/servicos'),
    (0, nest_validation_view_1.ValidationView)('servico/formulario', ({ request, errors }) => {
        return {
            servico: request.body,
            errors
        };
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_servico_dto_1.CreateServicoDto]),
    __metadata("design:returntype", Promise)
], ServicoController.prototype, "formularioNovoSalvar", null);
__decorate([
    (0, common_1.Get)(':id/atualizacao'),
    (0, common_1.Render)('servico/formulario'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ServicoController.prototype, "formularioAtualizacao", null);
__decorate([
    (0, common_1.Post)(':id/atualizacao'),
    (0, common_1.Redirect)('/servicos'),
    (0, nest_validation_view_1.ValidationView)('servico/formulario', ({ request, errors }) => {
        const { params, body } = request;
        return {
            servico: { ...body, id: params.id },
            errors
        };
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, create_servico_dto_1.CreateServicoDto]),
    __metadata("design:returntype", Promise)
], ServicoController.prototype, "formularioAtualizacaoSalvar", null);
__decorate([
    (0, common_1.Get)(':id/exclusao'),
    (0, common_1.Render)('servico/exclusao'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ServicoController.prototype, "confirmarExclusao", null);
__decorate([
    (0, common_1.Post)(':id/exclusao'),
    (0, common_1.Redirect)('/servicos'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ServicoController.prototype, "excluir", null);
exports.ServicoController = ServicoController = __decorate([
    (0, common_1.Controller)('servicos'),
    __metadata("design:paramtypes", [servico_service_1.ServicoService])
], ServicoController);
//# sourceMappingURL=servico.controller.js.map