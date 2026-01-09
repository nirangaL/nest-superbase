import { IsEmail, IsEmpty, IsString } from 'class-validator';

export class SignUpDto {
  @IsString({ message: 'Full name must be a string' })
  fullName: string;

  @IsEmail()
  @IsEmpty({ message: 'Email should not be provided' })
  email: string;

  @IsString()
  @IsEmpty()
  password: string;
}
