import { User } from "./user";

export interface Publication {
  id?: string;
  userId: string;
  textContent: string;
  tags: string[];
  imageUrl?: string;
  likes: string[];
  comments: Comment[];
  timestamp: number;
  user?: User;
}
