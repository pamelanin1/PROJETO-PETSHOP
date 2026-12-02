import { CategoriaService } from './categoria.service';
import { CreateCategoriaDto } from './dtos/create-categoria.dto';
export declare class CategoriaController {
    private readonly categoriaService;
    constructor(categoriaService: CategoriaService);
    getAll(): Promise<object>;
    formularioNovo(): Promise<object>;
    formularioNovoSalvar(dados: CreateCategoriaDto): Promise<void>;
    formularioAtualizacao(id: number): Promise<object>;
    formularioAtualizacaoSalvar(id: number, dados: CreateCategoriaDto): Promise<void>;
    confirmarExclusao(id: number): Promise<object>;
    excluir(id: number): Promise<void>;
}
