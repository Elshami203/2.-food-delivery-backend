import { IsEmail, IsString, IsStrongPassword, MaxLength, MinLength } from 'class-validator';
export class registerDTO{
    @IsEmail()
    email!: string; 
    
    @MinLength(10)
    @MaxLength(11)
    phone!: string
    
    @IsString()
    @MinLength(1)
    name!: string

    @IsString()
    @IsStrongPassword(
    {
      minLength: 10,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 0,
    },
    {
      message: 'Password must be at least 10 characters with uppercase, lowercase, and numbers.',
    },
    )
    password!: string

    
}