import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-message-input',
  imports: [CommonModule, FormsModule],
  templateUrl: './message-input.html',
  styleUrl: './message-input.css',
})
export class MessageInput {
  inputText: string = '';

  @Output() send = new EventEmitter<string>();

  AquireInput(): string{
    return this.inputText.trim();
  }

  emitToParent(message: string): void {
    this.send.emit(message);
  }

  clearInput(): void {
    this.inputText = "";
  }

  sendMessage(){
    const text = this.AquireInput();
    if(!text) return
    this.emitToParent(text);
    this.clearInput();
  }
}
