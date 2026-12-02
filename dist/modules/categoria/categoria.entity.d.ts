import { BaseEntity } from 'typeorm';
import { Produto } from '../produto/produto.entity';
export declare class Categoria extends BaseEntity {
    categoriaID: number;
    nome: string;
    descricao: string;
    produtos: Produto[];
}
