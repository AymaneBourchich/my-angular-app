import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { MessageList } from "../message-list/message-list";
import { MessageInput } from "../message-input/message-input";

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule, MessageList, MessageInput],
  templateUrl: './chat.html',
  styleUrls:['./chat.css']
})

export class Chat {
  messages: Message[] = [];
  inputText: string = "";

  receiveMessage(text: string) {
    this.messages.push({text, sender: 'user'})
  }
}