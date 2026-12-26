import {SystemRole} from '../enum';
export class Users {
    constructor(
    id:number,
     name:string,
      email:string,
      phone:string,
      password_hash:string,
      system_role:SystemRole,
      created_at:Date,
      updated_at:Date|null,
      deleted_at:Date|null
    ){
        this.id = id,
        this.name = name,
        this.email= email,
        this.phone = phone,
        this.password_hash = password_hash,
        this.system_role = system_role,
        this.created_at = created_at,
        this.updated_at = updated_at,
        this.deleted_at = deleted_at 
    }

    id : number;
    name : string;
    email: string;
    phone: string;
    password_hash: string;
    system_role: SystemRole;
    created_at: Date;
    updated_at: Date|null;
    deleted_at: Date|null;
}