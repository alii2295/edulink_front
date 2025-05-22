import { User } from "./user";

export interface MyEvent {
  id: string;
  name: string;
  description: string;
  dateTime: number;
  organizer: User;
  participants: User[];
}
