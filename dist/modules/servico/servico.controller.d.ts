import { ServicoService } from './servico.service';
import { CreateServicoDto } from './dtos/create-servico.dto';
export declare class ServicoController {
    private readonly servicoService;
    constructor(servicoService: ServicoService);
    getAll(): Promise<object>;
    formularioNovo(): Promise<object>;
    formularioNovoSalvar(dados: CreateServicoDto): Promise<void>;
    formularioAtualizacao(id: number): Promise<object>;
    formularioAtualizacaoSalvar(id: number, dados: CreateServicoDto): Promise<void>;
    confirmarExclusao(id: number): Promise<object>;
    excluir(id: number): Promise<void>;
}
