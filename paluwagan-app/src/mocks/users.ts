import { User } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@test.com',
    role: 'admin',
    name: 'Admin User',
  },
  {
    id: '2',
    email: 'member@test.com',
    role: 'member',
    name: 'John Doe',
  },
  {
    id: '3',
    email: 'maria@test.com',
    role: 'member',
    name: 'Maria Santos',
  },
  {
    id: '4',
    email: 'jose@test.com',
    role: 'member',
    name: 'Jose Cruz',
  },
];
