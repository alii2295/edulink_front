import { Messagess } from './Message';
import { User } from './user';

export interface Group {
  id?: string;
  name: string;
  description?: string;
  members?: User[];
  messages?: Messagess[];
}
