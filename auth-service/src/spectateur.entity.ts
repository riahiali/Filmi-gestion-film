import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

export enum Role {
  ADMIN = 'ADMIN',
  EMPLOYEE = 'EMPLOYEE',
  SPECTATEUR = 'SPECTATEUR',
}

@Entity()
export class Spectateur {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nom: string;

  @Column()
  prenom: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  telephone: string;

  @CreateDateColumn()
  dateInscription: Date;

  @Column({ type: 'enum', enum: Role, default: Role.SPECTATEUR })
  role: Role;
}
