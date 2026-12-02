import { BaseEntity, Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Produto } from '../produto/produto.entity';

@Entity('categoria')
export class Categoria extends BaseEntity {
    @PrimaryGeneratedColumn({ name: 'categoriaID' })
    categoriaID!: number;

    @Column({ type: 'varchar', length: 100 })
    nome!: string;

    @Column({ type: 'text' })
    descricao!: string;

    @OneToMany(() => Produto, (produto) => produto.categoria)
    produtos!: Produto[];
}
