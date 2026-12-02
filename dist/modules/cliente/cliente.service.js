"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClienteService = void 0;
const common_1 = require("@nestjs/common");
const cliente_entity_1 = require("./cliente.entity");
const animal_entity_1 = require("../animal/animal.entity");
const nest_validation_view_1 = require("nest-validation-view");
let ClienteService = class ClienteService {
    async findAll() {
        let clientes = await cliente_entity_1.Cliente.find();
        return clientes;
    }
    async findOne(_id) {
        return cliente_entity_1.Cliente.findOne({
            where: { clienteID: _id }
        });
    }
    async findAllByName() {
        return cliente_entity_1.Cliente.find({ order: { nome: 'ASC' } });
    }
    async possuiAnimais(id) {
        return (await animal_entity_1.Animal.countBy({ FK_clienteID: id })) > 0;
    }
    async validarCpf(cpf, id) {
        const cliente = await cliente_entity_1.Cliente.findOneBy({ cpf });
        if (cliente && cliente.clienteID !== id) {
            throw new common_1.BadRequestException((0, nest_validation_view_1.buildValidationErrorPayload)([{
                    property: 'cpf',
                    constraints: { unique: 'Esse CPF já está cadastrado.' },
                }]));
        }
    }
    async create(dados) {
        dados.cpf = dados.cpf.trim();
        await this.validarCpf(dados.cpf);
        const cliente = cliente_entity_1.Cliente.create({ ...dados });
        return cliente.save();
    }
    async update(id, dados) {
        const cliente = await this.findOne(id);
        if (!cliente)
            return null;
        dados.cpf = dados.cpf.trim();
        await this.validarCpf(dados.cpf, cliente.clienteID);
        Object.assign(cliente, { ...dados });
        return cliente.save();
    }
    async remove(id) {
        const cliente = await this.findOne(id);
        if (!cliente)
            return false;
        if (await this.possuiAnimais(id)) {
            throw new common_1.ConflictException('O cliente possui animais cadastrados. Transfira ou exclua os animais antes.');
        }
        await cliente.remove();
        return true;
    }
};
exports.ClienteService = ClienteService;
exports.ClienteService = ClienteService = __decorate([
    (0, common_1.Injectable)()
], ClienteService);
//# sourceMappingURL=cliente.service.js.map