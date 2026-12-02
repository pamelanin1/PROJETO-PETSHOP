import { BadRequestException, ConflictException, Injectable } from '@nestjs/common';
import { Cliente } from './cliente.entity';
import { Animal } from '../animal/animal.entity';
import { buildValidationErrorPayload } from 'nest-validation-view';
import { CreateClienteDto } from './dtos/create-cliente.dto';

@Injectable()
export class ClienteService {

    async findAll(): Promise<Cliente[]> {
        let clientes = await Cliente.find();

        return clientes;
    }

    async findOne(_id: number): Promise<Cliente | null> {
        return Cliente.findOne({
            where: { clienteID: _id }
        });
    }

    async findAllByName(): Promise<Cliente[]> {
        return Cliente.find({ order: { nome: 'ASC' } });
    }

    async possuiAnimais(id: number): Promise<boolean> {
        return (await Animal.countBy({ FK_clienteID: id })) > 0;
    }

    private async validarCpf(cpf: string, id?: number): Promise<void> {
        const cliente = await Cliente.findOneBy({ cpf });
        if (cliente && cliente.clienteID !== id) {
            throw new BadRequestException(buildValidationErrorPayload([{
                property: 'cpf',
                constraints: { unique: 'Esse CPF já está cadastrado.' },
            }]));
        }
    }

    async create(dados: CreateClienteDto): Promise<Cliente> {
        dados.cpf = dados.cpf.trim();
        await this.validarCpf(dados.cpf);
        const cliente = Cliente.create({ ...dados });

        return cliente.save();
    }

    async update(id: number, dados: CreateClienteDto): Promise<Cliente | null> {
        const cliente = await this.findOne(id);

        if(!cliente) return null;

        dados.cpf = dados.cpf.trim();
        await this.validarCpf(dados.cpf, cliente.clienteID);
        Object.assign(cliente, { ...dados });

        return cliente.save();
    }

    async remove(id: number): Promise<boolean> {
        const cliente = await this.findOne(id);
        
        if(!cliente) return false;

        if (await this.possuiAnimais(id)) {
            throw new ConflictException('O cliente possui animais cadastrados. Transfira ou exclua os animais antes.');
        }

        await cliente.remove();

        return true;
    }
}
