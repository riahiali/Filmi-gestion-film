import { Repository } from 'typeorm';
import { Spectateur } from './spectateur.entity';
import { JwtService } from '@nestjs/jwt';
export declare class AuthService {
    private spectateurRepository;
    private jwtService;
    constructor(spectateurRepository: Repository<Spectateur>, jwtService: JwtService);
    register(data: any): Promise<Spectateur>;
    login(data: any): Promise<{
        accessToken: string;
    }>;
    getProfile(id: number): Promise<Spectateur>;
    updateProfile(id: number, data: any): Promise<Spectateur>;
    deleteProfile(id: number): Promise<void>;
}
