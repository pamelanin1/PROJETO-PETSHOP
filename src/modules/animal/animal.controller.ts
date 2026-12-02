import { Body, Controller, Get, NotFoundException, Param, Post, Redirect, Render } from '@nestjs/common';
import { AnimalService } from './animal.service';
import { CreateAnimalDto } from './dtos/create-animal.dto';
import { ValidationView } from 'nest-validation-view';

@Controller('animais')
export class AnimalController {

    constructor(private readonly animalService: AnimalService) {}

    @Get()
    @Render('animal/index')
    async getAll(): Promise<object> {
        let animais = await this.animalService.findAll(); 

        return { listaAnimais: animais }
    }

    @Get('novo')
    @Render('animal/formulario')
    async formularioNovo(): Promise<object> {
        return {};
    }

    @Post('novo')
    @Redirect('/animais')
    @ValidationView('animal/formulario', ({ request, errors }) => {
        return {
            animal: request.body, 
            errors
        };
    })
    async formularioNovoSalvar(@Body() dados: CreateAnimalDto): Promise<void> {
        await this.animalService.create(dados);
    }

    @Get(':id/atualizacao')
    @Render('animal/formulario')
    async formularioAtualizacao(@Param('id') id: number): Promise<object> {

        const animal = await this.animalService.findOne(id);

        if(!animal) {
            throw new NotFoundException('Animal não encontrado');
        }

        return { animal };
    }

    @Post(':id/atualizacao')
    @Redirect('/animais')
    @ValidationView('animal/formulario', ({ request, errors }) => {

        const { params, body } = request;

        return {
            animal: { ...body, id: params.id}, 
            errors
        };
    })
    async formularioAtualizacaoSalvar(@Param('id') id: number, @Body() dados: CreateAnimalDto): Promise<void> {
        await this.animalService.update(id, dados);
    }

    @Get(':id/exclusao')
    @Render('animal/exclusao')
    async confirmarExclusao(@Param('id') id: number): Promise<object> {
        const animal = await this.animalService.findOne(id);

        if(!animal) {
            throw new NotFoundException('Animal não encontrado');
        }

        return { animal }
    }

    @Post(':id/exclusao')
    @Redirect('/animais')
    async excluir(@Param('id') id: number): Promise<void> {
        await this.animalService.remove(id);
    }
}
