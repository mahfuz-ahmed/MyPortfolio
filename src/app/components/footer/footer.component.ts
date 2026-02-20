import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Heart, Code2, Github, Linkedin, Twitter, Mail } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  readonly Heart = Heart;
  readonly Code2 = Code2;
  readonly Github = Github;
  readonly Linkedin = Linkedin;
  readonly Twitter = Twitter;
  readonly Mail = Mail;

  currentYear = new Date().getFullYear();

  quickLinks = ['About', 'Skills', 'Projects', 'Experience', 'Contact'];
  services = ['Web Development', 'System Architecture', 'Cloud Solutions', 'API Development', 'Consulting'];
  socials = [
    { icon: Github, href: 'https://github.com/mahfuz-ahmed', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/the-mahfuz-ahmed/', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: 'mailto:mahfuz9432@gmail.com', label: 'Email' },
  ];
}
