import { Component, OnInit } from '@angular/core';
import { GroupService } from './services/GroupService';
import { User } from 'src/app/models/user';
import { Messagess } from 'src/app/models/Message';
import { UserService } from '../profile/UserService';
import { AuthService } from 'src/app/auth/auth.services';
import { Router } from '@angular/router';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.css']
})
export class MessagesComponent implements OnInit {
  showCreateGroup: boolean = false;
  users: User[] = [];
  currentUser: User | null = null;
selectedUsers: any[] = [];
searchTerm = '';

  newGroupName: string = '';
  newGroupDescription: string = '';
  newMessage: string = '';
  selectedUserIds: string[] = [];

  conversations: any[] = [];
  selectedConversation: any = null;
  isLoadingMessages: boolean = false;

  constructor(
    private userService: UserService,
    private groupService: GroupService,
        private router: Router,
    
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.authService.getUserInfo().subscribe({
      next: (user) => {
        this.currentUser = user;
        this.loadUsers();
        this.loadGroups();
      },
      error: (err) => {
        console.error('Erreur lors de la récupération de l\'utilisateur courant', err);
        this.currentUser = null;
      }
    });
  }
filteredUsers() {
  const term = this.searchTerm.toLowerCase();
  return this.users.filter(user =>
    (user.firstname + ' ' + user.lastname + ' ' + user.email)
      .toLowerCase()
      .includes(term) &&
    !this.selectedUsers.some(u => u.id === user.id)
  );
}
leaveGroup(groupId: string) {
  if (!this.currentUser) return;

  if (confirm('Es-tu sûr de vouloir quitter ce groupe ?')) {
    this.groupService.leaveGroup(groupId, this.currentUser.id).subscribe({
      next: () => {
        this.conversations = this.conversations.filter(g => g.id !== groupId);
        this.selectedConversation = null;
      },
      error: err => console.error('Erreur lors de la sortie du groupe', err)
    });
  }
}
 logout(): void {
    localStorage.removeItem('isLoggedIn');
    this.router.navigate(['/']);
  }
addUser(user: any) {
  this.selectedUsers.push(user);
  this.searchTerm = '';
}

removeUser(user: any) {
  this.selectedUsers = this.selectedUsers.filter(u => u.id !== user.id);
}
  loadUsers() {
    this.userService.getAllUsers().subscribe(data => {
      this.users = data.filter(user => user.id !== this.currentUser?.id);
    });
  }
getSenderName(msg: any): string {
  if (msg.sender && msg.sender.firstName) {
    return msg.sender.firstName + ' ' + msg.sender.lastName;
  }
  return 'Anonyme';
}

  loadGroups() {
    this.groupService.getAllGroups().subscribe({
      next: (data) => {
        this.conversations = data;
        if (this.conversations.length > 0 && !this.selectedConversation) {
          this.selectConversation(this.conversations[0]);
        }
      },
      error: (err) => console.error('Erreur lors du chargement des groupes', err)
    });
  }

  selectConversation(convo: any) {
    this.selectedConversation = convo;
    this.loadMessages(convo.id);
  }

  loadMessages(groupId: string) {
    this.isLoadingMessages = true;
    this.groupService.getGroupMessages(groupId).subscribe({
      next: (messages) => {
        this.selectedConversation.messages = messages;
        this.scrollToBottom();
        this.isLoadingMessages = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des messages', err);
        this.isLoadingMessages = false;
      }
    });
  }

  scrollToBottom() {
    setTimeout(() => {
      const messagesList = document.querySelector('.messages-list');
      if (messagesList) {
        messagesList.scrollTop = messagesList.scrollHeight;
      }
    }, 100);
  }

  createGroup() {
    const members = [...this.selectedUserIds.map(id => ({ id } as User))];
    if (this.currentUser) {
      members.push({ id: this.currentUser.id } as User);
    }

    const newGroup = {
      name: this.newGroupName,
      description: this.newGroupDescription,
      members: members
    };

    this.groupService.createGroup(newGroup).subscribe({
      next: (group) => {
        this.conversations.push(group);
        this.selectConversation(group);
        this.cancelGroup();
      },
      error: (err) => console.error('Erreur lors de la création du groupe', err)
    });
  }

  cancelGroup() {
    this.showCreateGroup = false;
    this.newGroupName = '';
    this.newGroupDescription = '';
    this.selectedUserIds = [];
  }

  isMyMessage(msg: any): boolean {
    return this.currentUser && msg.sender && msg.sender.id === this.currentUser.id;
  }



  sendMessage() {
    if (this.selectedConversation && this.newMessage.trim() && this.currentUser) {
      const messageToSend: Messagess = {
        content: this.newMessage.trim(),
        sender: this.currentUser,
      };

      this.groupService.postInGroup(this.selectedConversation.id, messageToSend).subscribe({
        next: (msg) => {
          if (!this.selectedConversation.messages) {
            this.selectedConversation.messages = [];
          }
          this.selectedConversation.messages.push(msg);
          this.newMessage = '';
          this.scrollToBottom();
        },
        error: (err) => console.error('Erreur d\'envoi de message', err)
      });
    }
  }
  getLastMessagePreview(convo: any): string {
  if (!convo.messages || convo.messages.length === 0) return 'Aucun message';
  
  const lastMessage = convo.messages[convo.messages.length - 1];
  const senderName = this.getSenderName(lastMessage);
  
  return `${senderName}: ${lastMessage.content.substring(0, 30)}${lastMessage.content.length > 30 ? '...' : ''}`;
}
}