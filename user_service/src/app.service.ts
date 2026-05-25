import { Injectable } from '@nestjs/common';

export interface User {
  id: number;
  name: string;
  password: string;
}


@Injectable()
export class AppService {

private users: User[] = 
  [
    {
      id: 1,
      name: 'Matheus',
      password: '123456'
    }
  ];


createUser(data: Omit<User, 'id'>) {
  if (this.users.find(u => u.name == data.name)) 
    {
      return { error: 'Usúario já existente'};
    }

    const user = {
      id: this.users.length + 1,
      ...data
    };
    this.users.push(user);
    return `Usuário ${user.name} criado com sucesso!`;
  }
}
