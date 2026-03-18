import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

@Component({
  selector: 'app-message-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './message-list.html',
  styleUrls: ['./message-list.css'],
})
export class MessageList {
  @Input() messages: Message[] = [];
}
