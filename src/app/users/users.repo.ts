import {Users} from './users.entity';
import {db} from '../../common/knex/knex';

const USER_COLUMNS = [
    'id', 'name', 'email','phone','password_hash','system_role','created_at','updated_at','deleted_at'
];

function isEntity(row:any){
    return new Users({
        id : row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        passwordHash: row.password_hash,
        systemRole: row.system_role,
        createdAt: row.created_at,
        updatedAt: row.updated_at,
        deletedAt: row.deleted_at 
    })
}

export async function findUserByEmail(email: string): Promise<Users | undefined>{
    const row = await db('users').select(
        USER_COLUMNS
    ).where("email",email).whereNull('deleted_at').first(); 

    return row ? isEntity(row) : undefined;
}


    export async function checkUserByEmailOrPhone(email:string,phone:string){
        const result = await db.raw(`
                SELECT EXISTS (SELECT 1 FROM users WHERE email = ? OR phone = ? AS "exists")
            `,[email,phone])

            return result.rows[0].exists;
    }

export async function createUsers(user:Partial<Users>): Promise<Users>{
    const [row] = await db('users').insert({
        name: user.name,
        email: user.email,
        phone: user.phone,
        password_hash: user.passwordHash,
        system_role: user.systemRole,
        created_at: user.createdAt,
        updated_at: user.updatedAt,
    }).returning(USER_COLUMNS);

    return isEntity(row);
}