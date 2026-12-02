import { Injectable, MiddlewareConsumer, Module, NestMiddleware, NestModule } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';
import { AnimalController } from './animal.controller';
import { AnimalService } from './animal.service';
import { ClienteModule } from '../cliente/cliente.module';
import { ClienteService } from '../cliente/cliente.service';

@Injectable()
class ClientesMiddleware implements NestMiddleware {
    constructor(private readonly clienteService: ClienteService) {}

    async use(req: Request, res: Response, next: NextFunction): Promise<void> {
        res.locals.clientes = await this.clienteService.findAllByName();
        next();
    }
}

@Module({
    imports: [ClienteModule],
    controllers: [AnimalController],
    providers: [AnimalService],
})
export class AnimalModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(ClientesMiddleware).forRoutes(AnimalController);
    }
}
