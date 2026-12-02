import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, IsNumber, MaxLength, Min, Max } from 'class-validator';

export class CreateServicoDto {
    @IsString()
    @IsNotEmpty({ message: 'O campo tipo é obrigatório' })
    @MaxLength(100)
    tipo!: string;

    @Transform(({ value }) => value === '' ? undefined : Number(value))
    @IsNumber({ maxDecimalPlaces: 2 }, { message: 'Informe um valor válido com até duas casas decimais' })
    @Min(0)
    @Max(99999999.99)
    valor!: number;

    @IsString()
    @IsNotEmpty({ message: 'O campo descrição é obrigatório' })
    @MaxLength(2000)
    descricao!: string;
}
