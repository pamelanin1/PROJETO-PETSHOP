import { Body, Controller, Get, NotFoundException, Param, Post, Redirect, Render } from '@nestjs/common';
import { ProdutoService } from './produto.service';
import { CreateProdutoDto } from './dtos/create-produto.dto';
import { ValidationView } from 'nest-validation-view';

@Controller('produtos')
export class ProdutoController {

    constructor(private readonly produtoService: ProdutoService) {}

    @Get()
    @Render('produto/index')
    async getAll(): Promise<object> {
        let produtos = await this.produtoService.findAll(); 

        return { listaProdutos: produtos }
    }

    @Get('novo')
    @Render('produto/formulario')
    async formularioNovo(): Promise<object> {
        return {};
    }

    @Post('novo')
    @Redirect('/produtos')
    @ValidationView('produto/formulario', ({ request, errors }) => {
        return {
            produto: request.body, 
            errors
        };
    })
    async formularioNovoSalvar(@Body() dados: CreateProdutoDto): Promise<void> {
        await this.produtoService.create(dados);
    }

    @Get(':id/atualizacao')
    @Render('produto/formulario')
    async formularioAtualizacao(@Param('id') id: number): Promise<object> {

        const produto = await this.produtoService.findOne(id);

        if(!produto) {
            throw new NotFoundException('Produto não encontrado');
        }

        return { produto };
    }

    @Post(':id/atualizacao')
    @Redirect('/produtos')
    @ValidationView('produto/formulario', ({ request, errors }) => {

        const { params, body } = request;

        return {
            produto: { ...body, id: params.id}, 
            errors
        };
    })
    async formularioAtualizacaoSalvar(@Param('id') id: number, @Body() dados: CreateProdutoDto): Promise<void> {
        await this.produtoService.update(id, dados);
    }

    @Get(':id/exclusao')
    @Render('produto/exclusao')
    async confirmarExclusao(@Param('id') id: number): Promise<object> {
        const produto = await this.produtoService.findOne(id);

        if(!produto) {
            throw new NotFoundException('Produto não encontrado');
        }

        return { produto }
    }

    @Post(':id/exclusao')
    @Redirect('/produtos')
    async excluir(@Param('id') id: number): Promise<void> {
        await this.produtoService.remove(id);
    }
}
