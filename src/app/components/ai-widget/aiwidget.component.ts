import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, MessageCircle, X, Send, Sparkles } from 'lucide-angular';

@Component({
  selector: 'app-ai-widget',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './aiwidget.component.html',
  styleUrl: './aiwidget.component.css'
})
export class AIWidgetComponent {
  readonly MessageCircle = MessageCircle;
  readonly X = X;
  readonly Send = Send;
  readonly Sparkles = Sparkles;

  isOpen = false;
  messages = [
    { text: "Hi! I'm your AI assistant. Ask me anything about my experience, skills, or projects!", isUser: false },
  ];
  inputValue = '';

  quickQuestions = [
    'What tech stack do you use?',
    'Are you available for freelance?',
    'Tell me about your experience',
    'What are your rates?',
  ];

  handleSend(text?: string) {
    const messageText = text || this.inputValue;
    if (!messageText.trim()) return;

    this.messages.push({ text: messageText, isUser: true });
    this.inputValue = '';

    setTimeout(() => {
      let response = '';
      const lowerMessage = messageText.toLowerCase();

      if (lowerMessage.includes('tech') || lowerMessage.includes('stack')) {
        response = "I specialize in Angular, ASP.NET Core, SQL Server, and Azure. I'm also experienced with TypeScript, RxJS, Entity Framework, Docker, and Kubernetes.";
      } else if (lowerMessage.includes('available') || lowerMessage.includes('freelance')) {
        response = "Yes, I'm currently available for full-time positions and select freelance projects. Feel free to reach out through the contact form!";
      } else if (lowerMessage.includes('experience') || lowerMessage.includes('background')) {
        response = "I have 8+ years of experience building enterprise applications. I've worked on ERP systems, financial platforms, e-commerce solutions, and more.";
      } else if (lowerMessage.includes('rate')) {
        response = "My rates vary depending on project scope. Please use the contact form for a quote.";
      } else {
        response = "That's a great question! For detailed information, please check out my portfolio or contact me directly.";
      }

      this.messages.push({ text: response, isUser: false });
    }, 800);
  }

  toggleChat() {
    this.isOpen = !this.isOpen;
  }
}
