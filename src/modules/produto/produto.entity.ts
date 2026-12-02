import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Categoria } from '../categoria/categoria.entity';

@Entity('produto')
export class Produto extends BaseEntity {
    @PrimaryGeneratedColumn({ name: 'produtoID' })
    id!: number;

    @Column({ type: 'varchar', length: 100 })
    nome!: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    preco!: number;

    @Column({ type: 'int' })
    estoque!: number;

    @Column({ type: 'int', name: 'FK_categoriaID', nullable: false })
    FK_categoriaID!: number;

    @ManyToOne(() => Categoria, (categoria) => categoria.produtos, {
        nullable: false,
        onDelete: 'RESTRICT',
    })
    @JoinColumn({ name: 'FK_categoriaID', referencedColumnName: 'categoriaID' })
    categoria!: Categoria;
}
