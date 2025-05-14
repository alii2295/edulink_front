import { User } from "./user";
import { Commentaire } from "./Commentaire.model";


export interface Publication {
  id?: string;
  userId: string;
    firstName: string;
    lastName: string;

  textContent: string;
  tags: string[];
  imageUrl?: string;
  likes: string[];
  comments?: Commentaire[];
  timestamp: number;
  user?: User;
    likedByCurrentUser?: boolean; // ajouté pour savoir si liké

}
