// message.dto.ts

import { User } from "./user";

export class Messagess {
  id?: string;
  content?: string;
  timestamp?: number;
  isRead?: boolean;
  sender?: User;
  recipient?: User | null;
  groupId?: string | null;

  constructor(message?: Partial<Messagess>) {
    if (message) {
      this.id = message.id;
      this.content = message.content;
      this.timestamp = message.timestamp;
      this.isRead = message.isRead;
      // Ici on ne remplit que l'id de l'utilisateur, les autres champs sont optionnels / null
    this.groupId = message.groupId ?? null;
    }
  }
}
