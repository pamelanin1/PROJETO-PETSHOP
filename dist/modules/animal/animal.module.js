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
exports.AnimalModule = void 0;
const common_1 = require("@nestjs/common");
const animal_controller_1 = require("./animal.controller");
const animal_service_1 = require("./animal.service");
const cliente_module_1 = require("../cliente/cliente.module");
const cliente_service_1 = require("../cliente/cliente.service");
let ClientesMiddleware = class ClientesMiddleware {
    clienteService;
    constructor(clienteService) {
        this.clienteService = clienteService;
    }
    async use(req, res, next) {
        res.locals.clientes = await this.clienteService.findAllByName();
        next();
    }
};
ClientesMiddleware = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [cliente_service_1.ClienteService])
], ClientesMiddleware);
let AnimalModule = class AnimalModule {
    configure(consumer) {
        consumer.apply(ClientesMiddleware).forRoutes(animal_controller_1.AnimalController);
    }
};
exports.AnimalModule = AnimalModule;
exports.AnimalModule = AnimalModule = __decorate([
    (0, common_1.Module)({
        imports: [cliente_module_1.ClienteModule],
        controllers: [animal_controller_1.AnimalController],
        providers: [animal_service_1.AnimalService],
    })
], AnimalModule);
//# sourceMappingURL=animal.module.js.map