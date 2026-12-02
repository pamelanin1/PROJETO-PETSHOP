import { BadRequestException, Injectable } from '@nestjs/common';
import { Produto } from './produto.entity';
import { CategoriaService } from '../categoria/categoria.service';
import { buildValidationErrorPayload } from 'nest-validation-view';
import { CreateProdutoDto } from './dtos/create-produto.dto';

@Injectable()
export class ProdutoService {

    constructor(private readonly categoriaService: CategoriaService) {}

    private async buscarCategoria(id: number) {
        const categoria = await this.categoriaService.findOne(id);
        if (!categoria) {
            throw new BadRequestException(buildValidationErrorPayload([{
                property: 'categoriaID',
                constraints: { exists: 'Selecione uma categoria cadastrada.' },
            }]));
        }
        return categoria;
    }

    async findAll(): Promise<Produto[]> {
        let produtos = await Produto.find({ relations: { categoria: true } });

        return produtos;
    }

    async findOne(_id: number): Promise<Produto | null> {
        return Produto.findOne({
            where: { id: _id },
            relations: { categoria: true }
        });
    }

    async create(dados: CreateProdutoDto): Promise<Produto> {
        const { categoriaID, ...campos } = dados;
        const categoria = await this.buscarCategoria(categoriaID);
        const produto = Produto.create({ ...campos, FK_categoriaID: categoriaID, categoria });

        return produto.save();
    }

    async update(id: number, dados: CreateProdutoDto): Promise<Produto | null> {
        const produto = await this.findOne(id);

        if(!produto) return null;

        const { categoriaID, ...campos } = dados;
        const categoria = await this.buscarCategoria(categoriaID);
        Object.assign(produto, { ...campos, FK_categoriaID: categoriaID, categoria });

        return produto.save();
    }

    async remove(id: number): Promise<boolean> {
        const produto = await this.findOne(id);
        
        if(!produto) return false;

        await produto.remove();

        return true;
    }
}
