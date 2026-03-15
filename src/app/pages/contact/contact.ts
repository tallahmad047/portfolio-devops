import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: false,
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  form = { name: '', email: '', subject: '', message: '' };

  sendMessage() {
    const { name, email, subject, message } = this.form;
    const mailto = `mailto:ahmed.tall@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`De: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.open(mailto);
  }
}