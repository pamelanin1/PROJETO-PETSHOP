import { ProdutoService } from './produto.service';
import { CreateProdutoDto } from './dtos/create-produto.dto';
export declare class ProdutoController {
    private readonly produtoService;
    constructor(produtoService: ProdutoService);
    getAll(): Promise<object>;
    formularioNovo(): Promise<object>;
    formularioNovoSalvar(dados: CreateProdutoDto): Promise<void>;
    formularioAtualizacao(id: number): Promise<object>;
    formularioAtualizacaoSalvar(id: number, dados: CreateProdutoDto): Promise<void>;
    confirmarExclusao(id: number): Promise<object>;
    excluir(id: number): Promise<void>;
}
