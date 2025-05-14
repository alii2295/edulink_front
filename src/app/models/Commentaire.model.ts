export interface Commentaire {
  id?: string;
  userId: string;
  userFirstName?: string;
  userLastName?: string;
  text: string;
  timestamp?: number;
}
