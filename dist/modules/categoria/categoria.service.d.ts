import { Categoria } from './categoria.entity';
import { CreateCategoriaDto } from './dtos/create-categoria.dto';
export declare class CategoriaService {
    findAll(): Promise<Categoria[]>;
    findOne(_id: number): Promise<Categoria | null>;
    findAllByName(): Promise<Categoria[]>;
    possuiProdutos(id: number): Promise<boolean>;
    create(dados: CreateCategoriaDto): Promise<Categoria>;
    update(id: number, dados: CreateCategoriaDto): Promise<Categoria | null>;
    remove(id: number): Promise<boolean>;
}
