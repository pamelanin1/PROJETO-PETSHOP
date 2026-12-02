import { BaseEntity } from 'typeorm';
import { Categoria } from '../categoria/categoria.entity';
export declare class Produto extends BaseEntity {
    id: number;
    nome: string;
    preco: number;
    estoque: number;
    FK_categoriaID: number;
    categoria: Categoria;
}
