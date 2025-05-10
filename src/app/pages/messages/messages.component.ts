import { Component } from '@angular/core';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.component.html',
  styleUrls: ['./messages.component.css']
})
export class MessagesComponent {
  showCreateGroup: boolean = false;
  newGroupName: string = '';
  newGroupMembers: string = '';
  newMessage: string = '';
  selectedConversation: any = null;

  conversations: any[] = [
    {
      name: 'Amira',
      lastMessage: 'À bientôt !',
      unread: 0,
      isGroup: false,
      messages: [
        { from: 'Amira', content: 'Salut !', time: '10:00' },
        { from: 'Moi', content: 'Coucou', time: '10:01' },
        { from: 'Amira', content: 'À bientôt !', time: '10:02' },
      ],
    },
    {
      name: 'Groupe Dev',
      lastMessage: 'On se voit demain ?',
      unread: 1,
      isGroup: true,
      members: ['Amira', 'Yassine', 'Moi'],
      messages: [
        { from: 'Yassine', content: 'Qui code le front ?', time: '11:00' },
        { from: 'Amira', content: 'Pas moi 😅', time: '11:01' },
        { from: 'Moi', content: 'On se voit demain ?', time: '11:02' },
      ],
    }
  ];

  createGroup() {
    if (this.newGroupName.trim() !== '') {
      this.conversations.push({
        name: this.newGroupName + ' (Groupe)',
        lastMessage: '',
        unread: 0,
        isGroup: true,
        members: this.newGroupMembers.split(',').map(m => m.trim()),
        messages: []
      });
      this.cancelGroup();
    }
  }

  cancelGroup() {
    this.showCreateGroup = false;
    this.newGroupName = '';
    this.newGroupMembers = '';
  }

  selectConversation(convo: any) {
    this.selectedConversation = convo;
    convo.unread = 0;
  }

  sendMessage() {
    if (this.newMessage.trim() !== '' && this.selectedConversation) {
      this.selectedConversation.messages.push({
        from: 'Moi',
        content: this.newMessage.trim(),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      });
      this.selectedConversation.lastMessage = this.newMessage;
      this.newMessage = '';
    }
  }
}
