import { Group } from 'src/app/models/Group';
import { Messagess } from 'src/app/models/Message';
import { User } from 'src/app/models/user';


// Exemple basique sans base de données, remplace par tes propres appels DB
const groups: Group[] = [];
const users: User[] = [];
const messages: Messagess[] = [];

export class GroupService {

  async createGroup(groupDTO: Group): Promise<Group> {
    const newGroup = new Group();
    newGroup.id = generateId();
    newGroup.name = groupDTO.name;
    newGroup.description = groupDTO.description;
    newGroup.members = [];

    groups.push(newGroup);

    return this.toGroupDTO(newGroup);
  }

  async joinGroup(groupId: string, userId: string): Promise<void> {
    const group = groups.find(g => g.id === groupId);
    const user = users.find(u => u.id === userId);
    if (!group) throw new Error('Group not found');
    if (!user) throw new Error('User not found');

    if (!group.members) group.members = [];
    if (!group.members.some(m => m.id === userId)) {
      group.members.push(user);
    }
  }

  async leaveGroup(groupId: string, userId: string): Promise<void> {
    const group = groups.find(g => g.id === groupId);
    if (!group) throw new Error('Group not found');

    if (group.members) {
      group.members = group.members.filter(m => m.id !== userId);
    }
  }

  async postInGroup(groupId: string, messageDTO: Partial<Messagess>): Promise<Messagess> {
    const group = groups.find(g => g.id === groupId);
    if (!group) throw new Error('Group not found');

    const user = users.find(u => u.id === messageDTO.sender?.id);
    if (!user) throw new Error('User not found');

    const message = new Messagess();
    message.id = generateId();
    message.content = messageDTO.content ?? '';
    message.sender = user;
//    message.groupId = group;
    message.timestamp = Date.now();  // timestamp en ms depuis Epoch

    messages.push(message);

    return this.toMessageDTO(message);
  }

 /* async getGroupMessages(groupId: string): Promise<Messagess[]> {
    const group = groups.find(g => g.id === groupId);
    if (!group) throw new Error('Group not found');

   // const groupMessages = messages.filter(m => m.group?.id === groupId);

   // return groupMessages.map(m => this.toMessageDTO(m));
  }*/

  private toGroupDTO(group: Group): Group {
    return {
      id: group.id,
      name: group.name,
      description: group.description,
      members: group.members || [],
      messages: group.messages || []
    };
  }

  private toMessageDTO(message: Messagess): Messagess{
    return {
      id: message.id,
      content: message.content,
      timestamp: message.timestamp,
      isRead: false,  // ou ta logique ici
      sender: message.sender,
      recipient: null,
  //    groupId: message.group?.id ?? null
    };
  }
}

function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}
