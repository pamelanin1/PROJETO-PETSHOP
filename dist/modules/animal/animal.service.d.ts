import { Animal } from './animal.entity';
import { ClienteService } from '../cliente/cliente.service';
import { CreateAnimalDto } from './dtos/create-animal.dto';
export declare class AnimalService {
    private readonly clienteService;
    constructor(clienteService: ClienteService);
    private buscarCliente;
    findAll(): Promise<Animal[]>;
    findOne(_id: number): Promise<Animal | null>;
    create(dados: CreateAnimalDto): Promise<Animal>;
    update(id: number, dados: CreateAnimalDto): Promise<Animal | null>;
    remove(id: number): Promise<boolean>;
}
