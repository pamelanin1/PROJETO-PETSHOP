import { Injectable } from '@nestjs/common';
import { Servico } from './servico.entity';
import { CreateServicoDto } from './dtos/create-servico.dto';

@Injectable()
export class ServicoService {

    async findAll(): Promise<Servico[]> {
        let servicos = await Servico.find();

        return servicos;
    }

    async findOne(_id: number): Promise<Servico | null> {
        return Servico.findOne({
            where: { id: _id }
        });
    }

    async create(dados: CreateServicoDto): Promise<Servico> {
        const servico = Servico.create({ ...dados });

        return servico.save();
    }

    async update(id: number, dados: CreateServicoDto): Promise<Servico | null> {
        const servico = await this.findOne(id);

        if(!servico) return null;

        Object.assign(servico, { ...dados });

        return servico.save();
    }

    async remove(id: number): Promise<boolean> {
        const servico = await this.findOne(id);
        
        if(!servico) return false;

        await servico.remove();

        return true;
    }
}
