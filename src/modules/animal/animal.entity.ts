import { BaseEntity, Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Cliente } from '../cliente/cliente.entity';


@Entity('animal')
export class Animal extends BaseEntity {
  @PrimaryGeneratedColumn({ name: 'animalID' })
  id!: number;

  @Column({ type: 'varchar', length: 100 })
  nome!: string;

  @Column({ type: 'varchar', length: 100 })
  raca!: string;

  @Column({ type: 'varchar', length: 30 })
  porte!: string;

  @Column({ type: 'varchar', length: 50 })
  especie!: string;

  @Column({ type: 'varchar', length: 20 })
  sexo!: string;

  @Column({ type: 'int' })
  idade!: number;

  
  @Column({ type: 'int', name: 'FK_clienteID', nullable: false })
  FK_clienteID!: number;

  @ManyToOne(() => Cliente, (cliente) => cliente.animais, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'FK_clienteID', referencedColumnName: 'clienteID' })
  cliente!: Cliente;
}
