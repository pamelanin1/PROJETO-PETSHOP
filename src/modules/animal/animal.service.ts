import { BadRequestException, Injectable } from '@nestjs/common';
import { Animal } from './animal.entity';
import { ClienteService } from '../cliente/cliente.service';
import { buildValidationErrorPayload } from 'nest-validation-view';
import { CreateAnimalDto } from './dtos/create-animal.dto';

@Injectable()
export class AnimalService {

    constructor(private readonly clienteService: ClienteService) {}

    private async buscarCliente(id: number) {
        const cliente = await this.clienteService.findOne(id);
        if (!cliente) {
            throw new BadRequestException(buildValidationErrorPayload([{
                property: 'clienteID',
                constraints: { exists: 'Selecione um cliente cadastrado.' },
            }]));
        }
        return cliente;
    }

    async findAll(): Promise<Animal[]> {
        let animais = await Animal.find({ relations: { cliente: true } });

        return animais;
    }

    async findOne(_id: number): Promise<Animal | null> {
        return Animal.findOne({
            where: { id: _id },
            relations: { cliente: true }
        });
    }

    async create(dados: CreateAnimalDto): Promise<Animal> {
        const { clienteID, ...campos } = dados;
        const cliente = await this.buscarCliente(clienteID);
        const animal = Animal.create({ ...campos, FK_clienteID: clienteID, cliente });

        return animal.save();
    }

    async update(id: number, dados: CreateAnimalDto): Promise<Animal | null> {
        const animal = await this.findOne(id);

        if(!animal) return null;

        const { clienteID, ...campos } = dados;
        const cliente = await this.buscarCliente(clienteID);
        Object.assign(animal, { ...campos, FK_clienteID: clienteID, cliente });

        return animal.save();
    }

    async remove(id: number): Promise<boolean> {
        const animal = await this.findOne(id);
        
        if(!animal) return false;

        await animal.remove();

        return true;
    }
}
