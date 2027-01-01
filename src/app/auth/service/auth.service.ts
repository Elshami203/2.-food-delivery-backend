import {checkUserByEmailOrPhone} from "../../users/users.repo";
import { registerDTO } from "../dto/auth.dto";
import {userAlreadyExistsError} from '../errors';
export class AuthService {
    register = async(user : registerDTO) : Promise<void> => {
        // check if user exists by email
        const existing = checkUserByEmailOrPhone(user.email,user.phone);
        // if exists throw error
        if(existing){
            throw userAlreadyExistsError
        }
        // password hash

        //create user

        //create access token & refresh token

        //return tokens and user data
    }
}


