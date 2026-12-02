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
exports.AnimalService = void 0;
const common_1 = require("@nestjs/common");
const animal_entity_1 = require("./animal.entity");
const cliente_service_1 = require("../cliente/cliente.service");
const nest_validation_view_1 = require("nest-validation-view");
let AnimalService = class AnimalService {
    clienteService;
    constructor(clienteService) {
        this.clienteService = clienteService;
    }
    async buscarCliente(id) {
        const cliente = await this.clienteService.findOne(id);
        if (!cliente) {
            throw new common_1.BadRequestException((0, nest_validation_view_1.buildValidationErrorPayload)([{
                    property: 'clienteID',
                    constraints: { exists: 'Selecione um cliente cadastrado.' },
                }]));
        }
        return cliente;
    }
    async findAll() {
        let animais = await animal_entity_1.Animal.find({ relations: { cliente: true } });
        return animais;
    }
    async findOne(_id) {
        return animal_entity_1.Animal.findOne({
            where: { id: _id },
            relations: { cliente: true }
        });
    }
    async create(dados) {
        const { clienteID, ...campos } = dados;
        const cliente = await this.buscarCliente(clienteID);
        const animal = animal_entity_1.Animal.create({ ...campos, FK_clienteID: clienteID, cliente });
        return animal.save();
    }
    async update(id, dados) {
        const animal = await this.findOne(id);
        if (!animal)
            return null;
        const { clienteID, ...campos } = dados;
        const cliente = await this.buscarCliente(clienteID);
        Object.assign(animal, { ...campos, FK_clienteID: clienteID, cliente });
        return animal.save();
    }
    async remove(id) {
        const animal = await this.findOne(id);
        if (!animal)
            return false;
        await animal.remove();
        return true;
    }
};
exports.AnimalService = AnimalService;
exports.AnimalService = AnimalService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [cliente_service_1.ClienteService])
], AnimalService);
//# sourceMappingURL=animal.service.js.map