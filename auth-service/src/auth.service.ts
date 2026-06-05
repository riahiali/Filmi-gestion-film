import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Spectateur } from './spectateur.entity';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Spectateur)
    private spectateurRepository: Repository<Spectateur>,
    private jwtService: JwtService,
  ) {}

  async register(data: any): Promise<Spectateur> {
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const spectateur = this.spectateurRepository.create({
      nom: data.nom,
      prenom: data.prenom,
      email: data.email,
      password: hashedPassword,
      telephone: data.telephone,
      role: data.role,
    });
    return this.spectateurRepository.save(spectateur);
  }

  async login(data: any): Promise<{ accessToken: string }> {
    const spectateur = await this.spectateurRepository.findOne({ where: { email: data.email } });
    if (spectateur && (await bcrypt.compare(data.password, spectateur.password))) {
      const payload = { email: spectateur.email, sub: spectateur.id, role: spectateur.role };
      return { accessToken: this.jwtService.sign(payload) };
    }
    throw new UnauthorizedException('Invalid credentials');
  }

  async getProfile(id: number): Promise<Spectateur> {
    return this.spectateurRepository.findOne({ where: { id } });
  }

  async updateProfile(id: number, data: any): Promise<Spectateur> {
    await this.spectateurRepository.update(id, data);
    return this.getProfile(id);
  }

  async deleteProfile(id: number): Promise<void> {
    await this.spectateurRepository.delete(id);
  }
}
