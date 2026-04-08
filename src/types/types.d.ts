declare module "my-types" {
    export interface Company {
        id: number;
        name: string;
        tier: string;
        contact: string;
        address: string;
    }

    export interface User {
        id: number;
        name: string;
        position:string;
        email:string;
        password: string;
        isAdmin: boolean;
        company: Company;
    }

    export interface NewUserInput {
        name:string;
        position: string;
        email: string;
        password: string;
        isAdmin: boolean;
        companyId: number;
    }
}