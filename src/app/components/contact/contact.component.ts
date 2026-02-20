import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LucideAngularModule, Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, Download } from 'lucide-angular';
import emailjs from '@emailjs/browser';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, LucideAngularModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  readonly Mail = Mail;
  readonly Phone = Phone;
  readonly MapPin = MapPin;
  readonly Send = Send;
  readonly Github = Github;
  readonly Linkedin = Linkedin;
  readonly Twitter = Twitter;
  readonly Download = Download;

  formData = {
    name: '',
    email: '',
    subject: '',
    message: '',
  };

  isSubmitting = false;
  submitMessage = '';
  submitSuccess = false;

  socials = [
    { icon: Github, color: 'from-gray-500 to-gray-600', href: 'https://github.com/mahfuz-ahmed' },
    { icon: Linkedin, color: 'from-blue-500 to-blue-600', href: 'https://www.linkedin.com/in/the-mahfuz-ahmed/' },
    { icon: Twitter, color: 'from-sky-500 to-blue-500', href: '#' },
  ];

  ngOnInit() {
    // Initialize EmailJS once when component loads
    emailjs.init('dinqEkV68MZcoqoIH');
    console.log('EmailJS initialized');
  }

  async handleSubmit() {
    // Validate form
    if (!this.formData.name || !this.formData.email || !this.formData.subject || !this.formData.message) {
      this.submitMessage = 'Please fill in all fields.';
      this.submitSuccess = false;
      return;
    }

    this.isSubmitting = true;
    this.submitMessage = '';

    try {
      console.log('Attempting to send email...');
      console.log('Form data:', this.formData);

      // Send email using EmailJS
      const response = await emailjs.send(
        'service_fxryvxk',
        'template_grpvv1i',
        {
          from_name: this.formData.name,
          reply_to: this.formData.email,
          subject: this.formData.subject,
          message: this.formData.message,
        }
      );

      console.log('Email sent successfully:', response);
      this.submitMessage = 'Thank you for your message! I will get back to you soon.';
      this.submitSuccess = true;

      // Reset form
      this.formData = { name: '', email: '', subject: '', message: '' };

      // Clear success message after 5 seconds
      setTimeout(() => {
        this.submitMessage = '';
      }, 5000);

    } catch (error: any) {
      console.error('Failed to send email:', error);
      console.error('Error details:', {
        text: error?.text,
        status: error?.status,
        message: error?.message
      });

      // Show more specific error if available
      const errorMsg = error?.text || error?.message || 'Unknown error';
      this.submitMessage = `Failed to send: ${errorMsg}. Please contact me at mahfuz9432@gmail.com`;
      this.submitSuccess = false;
    } finally {
      this.isSubmitting = false;
    }
  }
}
