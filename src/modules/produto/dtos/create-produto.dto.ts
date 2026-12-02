import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, IsNumber, IsInt, MaxLength, Min, Max } from 'class-validator';

export class CreateProdutoDto {
    @IsString()
    @IsNotEmpty({ message: 'O campo nome é obrigatório' })
    @MaxLength(100)
    nome!: string;

    @Transform(({ value }) => value === '' ? undefined : Number(value))
    @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Informe um preço válido com até duas casas decimais' })
    @Min(0)
    @Max(99999999.99)
    preco!: number;

    @Transform(({ value }) => value === '' ? undefined : Number(value))
    @IsInt({ message: 'O estoque deve ser um número inteiro' })
    @Min(0)
    @Max(2147483647)
    estoque!: number;

    @Transform(({ value }) => value === '' ? undefined : Number(value))
    @IsInt({ message: 'Selecione uma categoria cadastrada' })
    @Min(1)
    categoriaID!: number;
}
