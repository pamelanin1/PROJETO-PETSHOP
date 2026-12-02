import { ClienteService } from './cliente.service';
import { CreateClienteDto } from './dtos/create-cliente.dto';
export declare class ClienteController {
    private readonly clienteService;
    constructor(clienteService: ClienteService);
    getAll(): Promise<object>;
    formularioNovo(): Promise<object>;
    formularioNovoSalvar(dados: CreateClienteDto): Promise<void>;
    formularioAtualizacao(id: number): Promise<object>;
    formularioAtualizacaoSalvar(id: number, dados: CreateClienteDto): Promise<void>;
    confirmarExclusao(id: number): Promise<object>;
    excluir(id: number): Promise<void>;
}
