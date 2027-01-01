import {SystemRole} from '../enum';
export class Users {
    constructor(data: Partial<Users>){
        this.id = data.id!,
        this.name = data.name!,
        this.email= data.email!,
        this.phone = data.phone!,
        this.passwordHash = data.passwordHash!,
        this.systemRole = data.systemRole!, 
        this.createdAt = data.createdAt ?? new Date(),
        this.updatedAt = data.updatedAt ?? new Date(),
        this.deletedAt = data.deletedAt ?? null 
    }

    id : number;
    name : string;
    email: string;
    phone: string;
    passwordHash: string;
    systemRole: SystemRole;
    createdAt: Date;
    updatedAt: Date|null;
    deletedAt: Date|null;
}