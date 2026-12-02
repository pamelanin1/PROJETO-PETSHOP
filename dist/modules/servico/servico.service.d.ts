import { Servico } from './servico.entity';
import { CreateServicoDto } from './dtos/create-servico.dto';
export declare class ServicoService {
    findAll(): Promise<Servico[]>;
    findOne(_id: number): Promise<Servico | null>;
    create(dados: CreateServicoDto): Promise<Servico>;
    update(id: number, dados: CreateServicoDto): Promise<Servico | null>;
    remove(id: number): Promise<boolean>;
}
