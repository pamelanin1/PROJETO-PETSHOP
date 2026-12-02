import { Produto } from './produto.entity';
import { CategoriaService } from '../categoria/categoria.service';
import { CreateProdutoDto } from './dtos/create-produto.dto';
export declare class ProdutoService {
    private readonly categoriaService;
    constructor(categoriaService: CategoriaService);
    private buscarCategoria;
    findAll(): Promise<Produto[]>;
    findOne(_id: number): Promise<Produto | null>;
    create(dados: CreateProdutoDto): Promise<Produto>;
    update(id: number, dados: CreateProdutoDto): Promise<Produto | null>;
    remove(id: number): Promise<boolean>;
}
