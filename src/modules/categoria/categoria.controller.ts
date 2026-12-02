import { Body, Controller, Get, NotFoundException, Param, Post, Redirect, Render } from '@nestjs/common';
import { CategoriaService } from './categoria.service';
import { CreateCategoriaDto } from './dtos/create-categoria.dto';
import { ValidationView } from 'nest-validation-view';

@Controller('categorias')
export class CategoriaController {

    constructor(private readonly categoriaService: CategoriaService) {}

    @Get()
    @Render('categoria/index')
    async getAll(): Promise<object> {
        let categorias = await this.categoriaService.findAll(); 

        return { listaCategorias: categorias }
    }

    @Get('novo')
    @Render('categoria/formulario')
    async formularioNovo(): Promise<object> {
        return {};
    }

    @Post('novo')
    @Redirect('/categorias')
    @ValidationView('categoria/formulario', ({ request, errors }) => {
        return {
            categoria: request.body, 
            errors
        };
    })
    async formularioNovoSalvar(@Body() dados: CreateCategoriaDto): Promise<void> {
        await this.categoriaService.create(dados);
    }

    @Get(':id/atualizacao')
    @Render('categoria/formulario')
    async formularioAtualizacao(@Param('id') id: number): Promise<object> {

        const categoria = await this.categoriaService.findOne(id);

        if(!categoria) {
            throw new NotFoundException('Categoria não encontrada');
        }

        return { categoria };
    }

    @Post(':id/atualizacao')
    @Redirect('/categorias')
    @ValidationView('categoria/formulario', ({ request, errors }) => {

        const { params, body } = request;

        return {
            categoria: { ...body, categoriaID: params.id}, 
            errors
        };
    })
    async formularioAtualizacaoSalvar(@Param('id') id: number, @Body() dados: CreateCategoriaDto): Promise<void> {
        await this.categoriaService.update(id, dados);
    }

    @Get(':id/exclusao')
    @Render('categoria/exclusao')
    async confirmarExclusao(@Param('id') id: number): Promise<object> {
        const categoria = await this.categoriaService.findOne(id);

        if(!categoria) {
            throw new NotFoundException('Categoria não encontrada');
        }

        return { categoria, possuiProdutos: await this.categoriaService.possuiProdutos(id) }
    }

    @Post(':id/exclusao')
    @Redirect('/categorias')
    async excluir(@Param('id') id: number): Promise<void> {
        await this.categoriaService.remove(id);
    }
}
