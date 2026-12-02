import { Injectable, MiddlewareConsumer, Module, NestMiddleware, NestModule } from '@nestjs/common';
import type { Request, Response, NextFunction } from 'express';
import { ProdutoController } from './produto.controller';
import { ProdutoService } from './produto.service';
import { CategoriaModule } from '../categoria/categoria.module';
import { CategoriaService } from '../categoria/categoria.service';

@Injectable()
class CategoriasMiddleware implements NestMiddleware {
    constructor(private readonly categoriaService: CategoriaService) {}

    async use(req: Request, res: Response, next: NextFunction): Promise<void> {
        res.locals.categorias = await this.categoriaService.findAllByName();
        next();
    }
}

@Module({
    imports: [CategoriaModule],
    controllers: [ProdutoController],
    providers: [ProdutoService],
})
export class ProdutoModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        consumer.apply(CategoriasMiddleware).forRoutes(ProdutoController);
    }
}
