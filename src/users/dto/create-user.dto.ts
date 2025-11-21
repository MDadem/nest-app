import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty({ message: 'Le champ username est obligatoire.' })
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString({ message: 'Le username doit être une chaîne de caractères.' })
  username: string;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty({ message: 'Le champ email est obligatoire.' })
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsEmail({}, { message: 'Veuillez fournir une adresse email valide.' })
  email: string;

  // status is optional (we set "active" by default in service if you want)
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsString({ message: 'Le status doit être une chaîne.' })
  status?: string;
}
