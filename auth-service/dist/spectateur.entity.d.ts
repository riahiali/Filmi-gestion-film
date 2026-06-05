export declare enum Role {
    ADMIN = "ADMIN",
    EMPLOYEE = "EMPLOYEE",
    SPECTATEUR = "SPECTATEUR"
}
export declare class Spectateur {
    id: number;
    nom: string;
    prenom: string;
    email: string;
    password: string;
    telephone: string;
    dateInscription: Date;
    role: Role;
}
