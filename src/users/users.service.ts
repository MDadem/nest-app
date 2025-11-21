import { Injectable } from '@nestjs/common';
export interface User {
  id: number;
  username: string;
  email: string;
  status: string;
}
@Injectable()
export class UsersService {
  private users: User[] = [
    {
      id: 1,
      username: 'Mohamed',
      email: 'mohamed@esprit.tn',
      status: 'active',
    },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  private idCounter = 5;

  findAll(status?: string): User[] {
    if (status) {
      return this.users.filter((u) => u.status === status);
    }
    return this.users;
  }

  findOne(id: number): User | undefined {
    return this.users.find((u) => u.id === id);
  }

  create(user: { username: string; email: string; status?: string }): User {
    const newUser: User = {
      id: this.idCounter++,
      username: user.username,
      email: user.email,
      status: user.status ?? 'active', // default value
    };
    this.users.push(newUser);
    return newUser;
  }

  update(id: number, updateData: Partial<User>): User {
    const user = this.findOne(id);
    if (!user) throw new Error('User not found');
    Object.assign(user, updateData);
    return user;
  }

  remove(id: number): void {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) throw new Error('User not found');
    this.users.splice(index, 1);
  }
}
