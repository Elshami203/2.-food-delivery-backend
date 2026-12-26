import {config} from 'dotenv';
import path from 'node:path';
import {z} from 'zod';
config({path : path.resolve(__dirname, '../../../.env')});

const schema = z.object({
    PORT: z.string().default('3000'),
    DB_HOST: z.string().default('localhost'),
    DB_PORT: z.string().default('5432'),
    DB_USER: z.string().default('postgres'),
    DB_PASSWORD: z.string(),
    DB_NAME: z.string(),
    DB_POOL_MAX: z.string().default('10'),
    DB_MIGRATION_DIRECTORY : z.string().default('src/migrations'),
    DB_MIGRATION_EXTENSION : z.string().default('ts')

})

const parse = schema.parse(process.env);

export const env = {
    port : Number(parse.PORT),
    db : {
        host : parse.DB_HOST,
        port : Number(parse.DB_PORT),
        user : parse.DB_USER,
        password : parse.DB_PASSWORD,
        name : parse.DB_NAME,
        poolMax : Number(parse.DB_POOL_MAX),
        migrationDirectory : path.resolve(__dirname,'../../../',parse.DB_MIGRATION_DIRECTORY),
        migrationExtension : parse.DB_MIGRATION_EXTENSION
    }
}