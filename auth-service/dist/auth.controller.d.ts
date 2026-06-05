import { AuthService } from './auth.service';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(data: any): Promise<import("./spectateur.entity").Spectateur>;
    login(data: any): Promise<{
        accessToken: string;
    }>;
    logout(): Promise<{
        message: string;
    }>;
    getProfile(req: any): Promise<import("./spectateur.entity").Spectateur>;
    updateProfile(req: any, data: any): Promise<import("./spectateur.entity").Spectateur>;
    deleteProfile(req: any): Promise<void>;
}
