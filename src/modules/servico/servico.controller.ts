import { Body, Controller, Get, NotFoundException, Param, Post, Redirect, Render } from '@nestjs/common';
import { ServicoService } from './servico.service';
import { CreateServicoDto } from './dtos/create-servico.dto';
import { ValidationView } from 'nest-validation-view';

@Controller('servicos')
export class ServicoController {

    constructor(private readonly servicoService: ServicoService) {}

    @Get()
    @Render('servico/index')
    async getAll(): Promise<object> {
        let servicos = await this.servicoService.findAll(); 

        return { listaServicos: servicos }
    }

    @Get('novo')
    @Render('servico/formulario')
    async formularioNovo(): Promise<object> {
        return {};
    }

    @Post('novo')
    @Redirect('/servicos')
    @ValidationView('servico/formulario', ({ request, errors }) => {
        return {
            servico: request.body, 
            errors
        };
    })
    async formularioNovoSalvar(@Body() dados: CreateServicoDto): Promise<void> {
        await this.servicoService.create(dados);
    }

    @Get(':id/atualizacao')
    @Render('servico/formulario')
    async formularioAtualizacao(@Param('id') id: number): Promise<object> {

        const servico = await this.servicoService.findOne(id);

        if(!servico) {
            throw new NotFoundException('Serviço não encontrado');
        }

        return { servico };
    }

    @Post(':id/atualizacao')
    @Redirect('/servicos')
    @ValidationView('servico/formulario', ({ request, errors }) => {

        const { params, body } = request;

        return {
            servico: { ...body, id: params.id}, 
            errors
        };
    })
    async formularioAtualizacaoSalvar(@Param('id') id: number, @Body() dados: CreateServicoDto): Promise<void> {
        await this.servicoService.update(id, dados);
    }

    @Get(':id/exclusao')
    @Render('servico/exclusao')
    async confirmarExclusao(@Param('id') id: number): Promise<object> {
        const servico = await this.servicoService.findOne(id);

        if(!servico) {
            throw new NotFoundException('Serviço não encontrado');
        }

        return { servico }
    }

    @Post(':id/exclusao')
    @Redirect('/servicos')
    async excluir(@Param('id') id: number): Promise<void> {
        await this.servicoService.remove(id);
    }
}
