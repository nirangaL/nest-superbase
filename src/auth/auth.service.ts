import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { SignUpDto } from './dtos/signup.dto';
import { SupabaseService } from 'src/supabase/supabase.service';
import { SignInDto } from './dtos/signin.dto';

@Injectable()
export class AuthService {
  constructor(private readonly supabase: SupabaseService) {}
  async signUp(signUpDto: SignUpDto) {
    const { data, error } = await this.supabase.getClient().auth.signUp({
      email: signUpDto.email,
      password: signUpDto.password,
      options: {
        data: {
          full_name: signUpDto.fullName,
        },
      },
    });

    if (error) {
      throw new Error(error.message);
    }

    return data;
  }
  async signIn(signInDto: SignInDto) {
    const { data, error } = await this.supabase
      .getClient()
      .auth.signInWithPassword({
        email: signInDto.email,
        password: signInDto.password,
      });

    console.log(error);

    if (error) {
      throw new InternalServerErrorException(error);
    }

    return data;
  }
  signOut() {}
  resetPassword() {}
}
