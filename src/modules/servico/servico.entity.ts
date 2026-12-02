import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('servico')
export class Servico extends BaseEntity {
    @PrimaryGeneratedColumn({ name: 'servicoID' })
    id!: number;

    @Column({ type: 'varchar', length: 100 })
    tipo!: string;

    @Column({ type: 'decimal', precision: 10, scale: 2 })
    valor!: number;

    @Column({ type: 'text' })
    descricao!: string;
}
