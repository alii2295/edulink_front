import { Component, OnInit } from '@angular/core';
import { GroupService } from './services/GroupService';
import { User } from 'src/app/models/user';
import { Group } from 'src/app/models/Group';
import { Messagess } from 'src/app/models/Message';
import { UserService } from '../profile/UserService';


@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.css']
})
export class MessagesComponent implements OnInit {
  showCreateGroup: boolean = false;
  users: User[] = []; // tous les utilisateurs (pour création de groupe)
  currentUser!: User; // utilisateur connecté (à récupérer depuis un service auth)

  newGroupName: string = '';
  newGroupDescription: string = '';
  newMessage: string = '';
  selectedUserIds: string[] = [];

  conversations: any[] = [];
  selectedConversation: any = null;

  constructor(
    private userService: UserService,
    private groupService: GroupService
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadGroups();
    
  }

  loadUsers() {
    this.userService.getAllUsers().subscribe(data => {
      this.users = data;
    });
  }

  loadGroups() {
    this.groupService.getAllGroups().subscribe(data => {
      this.conversations = data;
    });
  }

  createGroup() {
    const members = this.selectedUserIds.map(id => ({ id } as User));
    const newGroup = {
      name: this.newGroupName,
      description: this.newGroupDescription,
      members: members
    };
    this.groupService.createGroup(newGroup).subscribe(() => {
      this.loadGroups();
      this.cancelGroup();
    });
  }

  cancelGroup() {
    this.showCreateGroup = false;
    this.newGroupName = '';
    this.newGroupDescription = '';
    this.selectedUserIds = [];
  }

  selectConversation(convo: any) {
    this.selectedConversation = convo;
  }

sendMessage() {
  if (this.selectedConversation && this.newMessage.trim()) {
    const messageToSend: Messagess = {
      content: this.newMessage.trim(),
      sender: this.currentUser // ou .id selon ton modèle
    };

    this.groupService.postInGroup(this.selectedConversation.id, messageToSend).subscribe({
      next: (msg) => {
        this.selectedConversation!.messages.push(msg);
        this.newMessage = '';
      },
      error: (err) => console.error('Erreur d’envoi de message', err)
    });
  }
}


}

