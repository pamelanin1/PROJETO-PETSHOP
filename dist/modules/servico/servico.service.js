"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServicoService = void 0;
const common_1 = require("@nestjs/common");
const servico_entity_1 = require("./servico.entity");
let ServicoService = class ServicoService {
    async findAll() {
        let servicos = await servico_entity_1.Servico.find();
        return servicos;
    }
    async findOne(_id) {
        return servico_entity_1.Servico.findOne({
            where: { id: _id }
        });
    }
    async create(dados) {
        const servico = servico_entity_1.Servico.create({ ...dados });
        return servico.save();
    }
    async update(id, dados) {
        const servico = await this.findOne(id);
        if (!servico)
            return null;
        Object.assign(servico, { ...dados });
        return servico.save();
    }
    async remove(id) {
        const servico = await this.findOne(id);
        if (!servico)
            return false;
        await servico.remove();
        return true;
    }
};
exports.ServicoService = ServicoService;
exports.ServicoService = ServicoService = __decorate([
    (0, common_1.Injectable)()
], ServicoService);
//# sourceMappingURL=servico.service.js.map