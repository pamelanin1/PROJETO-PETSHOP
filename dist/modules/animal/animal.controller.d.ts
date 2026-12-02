import { AnimalService } from './animal.service';
import { CreateAnimalDto } from './dtos/create-animal.dto';
export declare class AnimalController {
    private readonly animalService;
    constructor(animalService: AnimalService);
    getAll(): Promise<object>;
    formularioNovo(): Promise<object>;
    formularioNovoSalvar(dados: CreateAnimalDto): Promise<void>;
    formularioAtualizacao(id: number): Promise<object>;
    formularioAtualizacaoSalvar(id: number, dados: CreateAnimalDto): Promise<void>;
    confirmarExclusao(id: number): Promise<object>;
    excluir(id: number): Promise<void>;
}
