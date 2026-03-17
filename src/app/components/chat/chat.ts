import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.html',
  styleUrls:['./chat.css']
})

export class Chat {
  messages: Message[] = [];
  inputText: string = "";

  sendMessage() {
    const text = this.inputText.trim();
    if(!text) return;

    this.messages.push({text, sender: 'user'})
    this.inputText = ""
  }
}