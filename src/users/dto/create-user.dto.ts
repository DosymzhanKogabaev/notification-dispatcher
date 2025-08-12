import { IsEmail, IsEnum, IsOptional, IsPhoneNumber } from 'class-validator';

export enum PreferredTypeDto {
  email = 'email',
  sms = 'sms',
}

export class CreateUserDto {
  @IsEmail()
  email!: string;

  @IsOptional()
  @IsPhoneNumber()
  phone?: string;

  @IsEnum(PreferredTypeDto)
  preferredType!: PreferredTypeDto;
}
