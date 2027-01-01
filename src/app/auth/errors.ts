import { AppError } from "../../common/error/AppError";


   export const  userAlreadyExistsError = new AppError('user already exists',400);
   export const incorrectCredentialsError = new AppError('Invalid credentials',401);
