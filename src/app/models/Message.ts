import { User } from './user';

export interface Messagess {
  id?: string;
  content: string;
  timestamp?: Date;
  sender: User;
  
}
