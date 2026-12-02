import { BaseEntity } from 'typeorm';
export declare class Servico extends BaseEntity {
    id: number;
    tipo: string;
    valor: number;
    descricao: string;
}
