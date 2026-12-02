import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateCategoriaDto {
    @IsString()
    @IsNotEmpty({ message: 'O campo nome é obrigatório' })
    @MaxLength(100)
    nome!: string;

    @IsString()
    @IsNotEmpty({ message: 'O campo descrição é obrigatório' })
    @MaxLength(2000)
    descricao!: string;
}
