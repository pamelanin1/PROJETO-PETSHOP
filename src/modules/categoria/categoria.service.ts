import { ConflictException, Injectable } from '@nestjs/common';
import { Categoria } from './categoria.entity';
import { Produto } from '../produto/produto.entity';
import { CreateCategoriaDto } from './dtos/create-categoria.dto';

@Injectable()
export class CategoriaService {

    async findAll(): Promise<Categoria[]> {
        let categorias = await Categoria.find();

        return categorias;
    }

    async findOne(_id: number): Promise<Categoria | null> {
        return Categoria.findOne({
            where: { categoriaID: _id }
        });
    }

    async findAllByName(): Promise<Categoria[]> {
        return Categoria.find({ order: { nome: 'ASC' } });
    }

    async possuiProdutos(id: number): Promise<boolean> {
        return (await Produto.countBy({ FK_categoriaID: id })) > 0;
    }

    async create(dados: CreateCategoriaDto): Promise<Categoria> {
        const categoria = Categoria.create({ ...dados });

        return categoria.save();
    }

    async update(id: number, dados: CreateCategoriaDto): Promise<Categoria | null> {
        const categoria = await this.findOne(id);

        if(!categoria) return null;

        Object.assign(categoria, { ...dados });

        return categoria.save();
    }

    async remove(id: number): Promise<boolean> {
        const categoria = await this.findOne(id);
        
        if(!categoria) return false;

        if (await this.possuiProdutos(id)) {
            throw new ConflictException('A categoria possui produtos cadastrados. Transfira ou exclua os produtos antes.');
        }

        await categoria.remove();

        return true;
    }
}
